import { FileDown, Link2, MoreHorizontal, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

/* Overlays portal to <body>, outside any scoped subtree, so each content
   element carries the scope class itself. With `ds-folio` on <html> this is
   unnecessary. */
export function OverlaysDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Dialog>
        <DialogTrigger asChild>
          <Button>Publish</Button>
        </DialogTrigger>
        <DialogContent className="ds-folio">
          <DialogHeader>
            <DialogTitle>Publish the Q3 report?</DialogTitle>
            <DialogDescription>
              It goes to 212,000 subscribers at 7am tomorrow. You can still correct it after.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="ghost">Not yet</Button>
            <Button>Schedule for 7am</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="icon" aria-label="More">
            <MoreHorizontal />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="ds-folio" align="start">
          <DropdownMenuLabel>Report</DropdownMenuLabel>
          <DropdownMenuItem>
            <FileDown />
            Download PDF
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Link2 />
            Copy link
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive">
            <Trash2 />
            Withdraw
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost">Hover me</Button>
          </TooltipTrigger>
          <TooltipContent className="ds-folio">Figures are unaudited</TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  );
}
