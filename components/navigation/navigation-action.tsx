import { Plus } from "lucide-react";
import React from "react";
import ActionTooltips from "../action-tooltips";

const NavigationAction = () => {
  return (
    <div>
      <ActionTooltips
        side="right"
        align="center"
        label="Add a Server"
      >
        <button className="group cursor-pointer">
          <div className="flex mx-3 h-[48px] w-[48px] rounded-[24px] group-hover:rounded-[16px] overflow-hidden items-center justify-center bg-neutral-100 dark:bg-neutral-700 group-hover:!bg-emerald-500/70 transition-colors duration-300">
            <Plus
              className="group-hover:text-white transition text-emerald-500"
              size={25}
            />
          </div>
        </button>
      </ActionTooltips>

    </div>
  );
};

export default NavigationAction;
