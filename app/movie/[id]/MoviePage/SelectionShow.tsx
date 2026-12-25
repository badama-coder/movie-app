import { parseISO, format } from "date-fns";
import { Armchair, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type SelectionShowType = {
  selectedDate: string;
  selectedTime: string | null;
  hall: string;
  selectedSeat: string[];
};

export const SelectionShow = ({ selectedDate, selectedTime, hall, selectedSeat }: SelectionShowType) => {
  if (!selectedDate) return <span>Select a date</span>;

  const formatDate = format(parseISO(selectedDate), "EEE, MMM d, yyyy");
  return (
    <form>
      <div className="hidden w-75 h-fit border border-neutral-200 rounded-2xl p-6 lg:flex lg:flex-col lg:gap-5">
        <div className="flex gap-2 text-sm font-semibold items-center">
          <Armchair className="size-4 text-[#FB2C36]" />
          <span>Your selection</span>
        </div>
        <div className="text-[#737373] text-sm">
          {formatDate} · {!selectedTime ? "Choose a showtime" : selectedTime} · Hall {hall}{" "}
        </div>
        {selectedSeat.length === 0 ? (
          <div className="text-[#737373] text-sm">Your perfect seats are waiting.</div>
        ) : (
          <div className="flex flex-wrap gap-2.5">
            {selectedSeat.map((seat) => (
              <button
                key={seat}
                type="button"
                className="inline-flex items-center gap-2 rounded-full border border-[#82181A] bg-white px-3 py-2.5 font-medium text-neutral-900 transition hover:border-neutral-400 hover:bg-neutral-50 text-xs "
              >
                <span>{seat}</span>
                <span aria-hidden="true" className="text-neutral-500">
                  ·
                </span>
                <span>₮ 20,000</span>
              </button>
            ))}
          </div>
        )}
        <div className="flex justify-between items-center border-t border-neutral-200 pt-4">
          <div className="text-[#737373] text-sm">{selectedSeat.length} seats</div>
          <div className="text-2xl font-bold">₮ {selectedSeat.length * 20000}</div>
        </div>
        <Dialog>
          <form>
            <DialogTrigger
              render={
                <Button variant="outline" className="">
                  Continue <ArrowRight className="size-5" />
                </Button>
              }
            />
            <DialogContent className="sm:max-w-sm">
              <DialogHeader>
                <DialogTitle>Edit profile</DialogTitle>
                <DialogDescription>Make changes to your profile here. Click save when you&apos;re done.</DialogDescription>
              </DialogHeader>
              <FieldGroup>
                <Field>
                  <Label htmlFor="name-1">Name</Label>
                  <Input id="name-1" name="name" defaultValue="Pedro Duarte" />
                </Field>
                <Field>
                  <Label htmlFor="username-1">Username</Label>
                  <Input id="username-1" name="username" defaultValue="@peduarte" />
                </Field>
              </FieldGroup>
              <DialogFooter>
                <DialogClose render={<Button variant="outline">Cancel</Button>} />
                <Button type="submit">Save changes</Button>
              </DialogFooter>
            </DialogContent>
          </form>
        </Dialog>
        <div className="text-[#737373] text-[10px]">Seats are reserved when you confirm your booking.</div>
      </div>
    </form>
  );
};
