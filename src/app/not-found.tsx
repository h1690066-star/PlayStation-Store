import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="bg-white min-h-[60vh] flex items-center justify-center px-6">
      <div className="text-center max-w-md space-y-4">
        <h1 className="text-3xl font-light text-[#363636]">Page Not Found</h1>
        <p className="text-sm text-[#6b6b6b]">
          The PlayStation Store page you requested could not be found.
        </p>
        <Link
          href="/en-us/pages/latest"
          className="psw-primary-button px-6 h-10 inline-flex items-center justify-center"
        >
          Return to Store Latest
        </Link>
      </div>
    </main>
  );
}
