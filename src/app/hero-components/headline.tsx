import React from "react";

function HeadLine() {
  return (
    <div className="w-[525px]">
      <p className="text-4xl text-center font-bold">
        Votre <span className="text-[color:var(--color-theme)]"> site </span> doit{" "}
        <span className="text-[color:var(--color-theme)]" > donner envie</span> de <span className="text-[color:var(--color-theme)]">rester </span>,{" "}
        pas de 
        <span className="line-through decoration-black">
        <span className="text-[color:var(--color-theme)]"> revenir</span> en <span className="text-[color:var(--color-theme)]">arriere</span>
        </span>{" "}
        .
      </p>
      <div className="text-center mt-2.5 text-[15px] text-gray-300">
        <p>Design moderne , SEO solide , Suivi complet : </p>
        <p>on construit un site qui retient vos visiteurs et vous apporte des résultats.</p>
      </div>
    </div>
  );
}

export default HeadLine;
