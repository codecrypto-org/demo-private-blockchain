import React from "react";
import Link from "next/link";

function Header() {
  return (
    <Link href="/" className="flex items-center gap-2 cursor-pointer">
      <img
        src="/hexagon-logo.png"
        alt="CodeCrypto Bank Logo"
        className="h-16 w-16 rounded" 
      />
      <div className="leading-tight">
        <h1 className="text-white font-bold">
          codecrypto
        </h1>
        <h2 className="text-white font-bold">
          bank
        </h2>
      </div>
    </Link>
  );
}

export default Header;