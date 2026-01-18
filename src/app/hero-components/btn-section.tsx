import { FaRegCalendarAlt, FaChevronDown } from "react-icons/fa";
import Image from "next/image";

function BtnSection() {
  return (
    <div className="flex flex-row md:flex-row items-start gap-6">
      <div className="flex flex-col items-start gap-2">
        <button
          className="flex items-center gap-2 px-5 py-3 rounded-[10px] bg-[var(--color-theme)] text-black font-semibold
                     shadow-md hover:shadow-lg hover:scale-105 transition-transform duration-300"
        >
          <FaRegCalendarAlt size={20} />
          <span>Prendre RDV</span>
        </button>

        {/* Image juste en dessous */}
        <img
          src="/img/3_Un_Ptit_Click.png"
          alt="Petit Click"
          className="ml-[-40px] mt-[-20px]"
        />
      </div>

      {/* Bouton Découvrir nos projets */}
        <div className="flex-1">
            <button className="flex items-center justify-center gap-2 w-full px-5 py-3.5 rounded-[10px] border border-[var(--color-theme)] text-[var(--color-theme)] font-semibold hover:bg-[var(--color-theme)] hover:text-white transition-colors duration-300">
            <span className="text-[12px]">Découvrir nos projets</span>
            <FaChevronDown size={16} />
            </button>
        </div>
    </div>
  );
}

export default BtnSection;
