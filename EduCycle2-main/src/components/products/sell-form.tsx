
"use client";

import { useActionState, useFormStatus } from "react-dom";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { listProduct } from "@/app/sell/actions";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { Category, ProductCondition } from "@/lib/types";
import { Loader2, Upload } from "lucide-react";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { useProducts } from "@/context/product-context";


const productSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters."),
  description: z.string().min(10, "Description must be at least 10 characters."),
  price: z.coerce.number().positive("Price must be a positive number."),
  categoryId: z.string({ required_error: "Please select a category." }),
  condition: z.enum(["New", "Refurbished", "Used"], { required_error: "Please select a condition."}),
  images: z.custom<FileList>().refine(files => files && files.length > 0, "At least one image is required.").nullable(),
});

type ProductFormValues = z.infer<typeof productSchema>;

const initialState: { message:string, success: boolean, errors?:any } = {
  message: "",
  success: false,
  errors: {},
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <><Loader2 className="animate-spin mr-2" /> Listing Item...</> : "List Item"}
    </Button>
  );
}


export function SellForm({ categories }: { categories: Category[] }) {
  const { toast } = useToast();
  const { refetchProducts } = useProducts();
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const { user } = useAuth();
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  
  const [state, formAction] = useActionState(listProduct, initialState);

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      title: "",
      description: "",
      price: undefined,
      images: null,
      condition: "Used",
    }
  });


  useEffect(() => {
    if (!user || user.role !== 'seller') {
      toast({
        title: "Access Denied",
        description: "You must be logged in as a seller to list items.",
        variant: "destructive",
      });
      router.push('/login');
    }
  }, [user, router, toast]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      form.setValue("images", files);
      const newPreviews = Array.from(files).map(file => URL.createObjectURL(file));
      setImagePreviews(newPreviews);
    } else {
      form.setValue("images", null);
      setImagePreviews([]);
    }
  };

  useEffect(() => {
    if (state.message) {
      toast({
        title: state.success ? "Success!" : "Uh oh!",
        description: state.message,
        variant: state.success ? "default" : "destructive",
      });
      if (state.success) {
        // After successful server action, refetch products on the client
        refetchProducts();
        
        form.reset();
        setImagePreviews([]);
        if(formRef.current) {
          formRef.current.reset();
        }
      }
    }
  }, [state, toast, form, refetchProducts]);
  
  const onFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    form.trigger().then(isValid => {
      if(isValid) {
        const formData = new FormData(event.currentTarget);
        formAction(formData);
      }
    });
  }

  if (!user || user.role !== 'seller') {
    return null;
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>List an Item</CardTitle>
        <CardDescription>Fill out the details below to sell your item.</CardDescription>
      </CardHeader>
      <CardContent>
        <form ref={formRef} onSubmit={onFormSubmit} className="space-y-6">
           <input type="hidden" name="sellerId" value={user.id} />
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input id="title" {...form.register("title")} name="title" />
            {form.formState.errors.title && <p className="text-destructive text-sm">{form.formState.errors.title.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" {...form.register("description")} name="description"/>
            {form.formState.errors.description && <p className="text-destructive text-sm">{form.formState.errors.description.message}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="price">Price (₹)</Label>
              <Input id="price" type="number" step="0.01" {...form.register("price")} name="price" />
              {form.formState.errors.price && <p className="text-destructive text-sm">{form.formState.errors.price.message}</p>}
            </div>
            <div className="space-y-2">
              <Label>Category</Label>
              <Controller
                name="categoryId"
                control={form.control}
                render={({ field }) => (
                  <Select onValueChange={field.onChange} value={field.value} name="categoryId">
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map(cat => (
                        <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
               {form.formState.errors.categoryId && <p className="text-destructive text-sm">{form.formState.errors.categoryId.message}</p>}
            </div>
          </div>
          
          <div className="space-y-3">
            <Label>Condition</Label>
            <Controller
                name="condition"
                control={form.control}
                render={({ field }) => (
                    <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex gap-4"
                        name="condition"
                    >
                        {(["New", "Refurbished", "Used"] as ProductCondition[]).map(c => (
                             <div className="flex items-center space-x-2" key={c}>
                                <RadioGroupItem value={c} id={c} />
                                <Label htmlFor={c}>{c}</Label>
                            </div>
                        ))}
                    </RadioGroup>
                )}
            />
            {form.formState.errors.condition && <p className="text-destructive text-sm">{form.formState.errors.condition.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="images">Images</Label>
            <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
              <Input id="images" type="file" multiple accept="image/*" className="sr-only" {...form.register("images", { onChange: handleImageChange })} name="images" />
              <label htmlFor="images" className="cursor-pointer">
                <Upload className="mx-auto h-10 w-10 text-muted-foreground" />
                <p className="mt-2 text-sm text-muted-foreground">Click or drag to upload</p>
              </label>
            </div>
             {form.formState.errors.images && <p className="text-destructive text-sm">{form.formState.errors.images.message}</p>}
          </div>

          {imagePreviews.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {imagePreviews.map((src, index) => (
                <div key={index} className="relative group">
                  <Image src={src} alt={`Preview ${index + 1}`} width={150} height={150} className="rounded-md object-cover aspect-square" />
                </div>
              ))}
            </div>
          )}

          <SubmitButton />
        </form>
      </CardContent>
    </Card>
  );
}
