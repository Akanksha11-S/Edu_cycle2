import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export default function FaqPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-left mb-8">
        <h1 className="text-4xl font-headline font-bold text-primary">Frequently Asked Questions</h1>
        <p className="mt-2 text-lg text-muted-foreground">Find answers to common questions about using EduCycle.</p>
      </div>
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="item-1">
          <AccordionTrigger>How do I list an item for sale?</AccordionTrigger>
          <AccordionContent>
            To list an item, click on the "Sell" button in the navigation bar. You'll be asked to fill out a form with details about your product, including title, description, price, category, and images. Once you submit, your item will be live on the marketplace.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>Is it free to list items?</AccordionTrigger>
          <AccordionContent>
            Yes, listing items on EduCycle is completely free for all students. We don't charge any fees for listing or selling.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3">
          <AccordionTrigger>How do I contact a seller?</AccordionTrigger>
          <AccordionContent>
            On each product page, there is a "Contact Seller" button. This will open your default email client with a pre-filled email to the seller, so you can ask any questions you have.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-4">
          <AccordionTrigger>What is a "Verified Student"?</AccordionTrigger>
          <AccordionContent>
            A "Verified Student" badge indicates that the user has verified their student status with us, typically through a university email address. This adds an extra layer of trust to the transaction.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-5">
          <AccordionTrigger>How are payments handled?</AccordionTrigger>
          <AccordionContent>
            EduCycle is a platform to connect student buyers and sellers. All transactions and payments are handled directly between users. We recommend using secure payment methods and meeting in safe, public places on campus.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
