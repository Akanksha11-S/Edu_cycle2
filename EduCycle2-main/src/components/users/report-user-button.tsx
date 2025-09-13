"use client";

import { useState, useEffect, useTransition, useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/context/auth-context";
import type { User } from "@/lib/types";
import { AlertTriangle, Loader2 } from "lucide-react";
import { reportUserAction } from "@/app/users/actions";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

const initialState = {
  message: "",
  success: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" variant="destructive" disabled={pending}>
      {pending ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting...</> : "Submit Report"}
    </Button>
  );
}

export function ReportUserButton({ reportedUser }: { reportedUser: User }) {
  const { user: reporter } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [state, formAction] = useActionState(reportUserAction, initialState);

  const isReportingSelf = reporter?.id === reportedUser.id;

  useEffect(() => {
    if (state.message && state.message !== "") {
      toast({
        title: state.success ? "Report Submitted" : "Error",
        description: state.message,
        variant: state.success ? "default" : "destructive",
      });
      if (state.success) {
        setIsOpen(false);
      }
    }
  }, [state, toast]);

  const handleButtonClick = () => {
    if (isReportingSelf) {
       toast({
        title: "Cannot Report Self",
        description: "You cannot report your own account.",
        variant: "destructive",
      });
      return;
    }

    if (!reporter) {
      toast({
        title: "Login Required",
        description: "You must be logged in to report a user.",
        variant: "destructive",
      });
      router.push("/login");
      return;
    }
    setIsOpen(true);
  };

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        onClick={handleButtonClick}
        disabled={isReportingSelf}
        aria-label="Report Seller"
      >
        <AlertTriangle className="mr-2 h-4 w-4" />
        Report Seller
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Report {reportedUser.name}</DialogTitle>
            <DialogDescription>
              Please provide a reason for your report. This will be reviewed by an administrator. False reports may result in account action.
            </DialogDescription>
          </DialogHeader>
          <form action={formAction} className="space-y-4">
            <input type="hidden" name="reporterId" value={reporter?.id || ""} />
            <input type="hidden" name="reportedUserId" value={reportedUser.id} />
            <div className="space-y-2">
              <Label htmlFor="reason">Reason for reporting</Label>
              <Textarea
                id="reason"
                name="reason"
                placeholder={`Why are you reporting ${reportedUser.name}?`}
                required
                rows={4}
              />
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="ghost">Cancel</Button>
              </DialogClose>
              <SubmitButton />
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
