type StepTitleProps = {
    step: string;
    title: string;
    detail: string;
}

export const StepTitle = ({step, title, detail}: StepTitleProps) => {
  return (
        <div className="flex justify-between items-center mb-6">
            <div className="flex gap-2 font-semibold items-center">
                <span className="bg-[#1717171A] rounded-full size-8 flex justify-center items-center text-xs ">{step}</span>
                <span className="text-xl">{title}</span>
            </div>
            <div className="text-xs text-[#737373]">{step === "02" ? "Hall" : ""} {detail}</div>

        </div>

  )
}
