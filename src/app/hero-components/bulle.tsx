import Image from "next/image";

function Bulle() {
  return (
        <div className="w-full flex justify-center items-center mt-2.5">
          <div className="flex items-center bg-white rounded-full px-4 py-3 gap-4 shadow-[0_0_15px_rgb(var(--color-theme-rgb))]">
            
            {/* Logo à gauche */}
            <div className="flex-shrink-0">
              <Image
                src="/img/2_Logo_Bulle.png"
                alt="Logo Bulle"
                width={36}
                height={36}
              />
            </div>
            <p className="text-black font-bold">
              CRÉER UN SITE WEB <span className="underline underline-offset-2">VRAIMENT</span> UNIQUE
            </p>
    
          </div>
        </div>
  );
}

export default Bulle