import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Figure } from "@/components/satori-ui/folio/figure";

export function CardsDemo() {
  return (
    <div className="@container flex w-full flex-col gap-8">
      <div className="grid gap-6 @md:grid-cols-3">
        <Figure label="Revenue" value="$48.2m" change="+14%" caption="on the same quarter last year" emphasis />
        <Figure label="Subscribers" value="212k" change="+9k" caption="net, after churn" />
        <Figure label="Margin" value="31%" change="+2.1 pts" caption="the third rise in a row" />
      </div>
      <Card className="max-w-md">
        <CardHeader>
          <CardTitle>The quarter in brief</CardTitle>
          <CardDescription>Published November 5 · Four minutes</CardDescription>
        </CardHeader>
        <CardContent className="text-[15px] leading-relaxed">
          Subscriptions carried the quarter. Advertising was flat, and the new print edition paid for itself in
          its second month.
        </CardContent>
        <CardFooter>
          <Button variant="link" className="px-0">
            Read the report
            <ArrowRight />
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
