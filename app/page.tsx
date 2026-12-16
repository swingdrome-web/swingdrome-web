import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6">
      <main className="flex w-full max-w-3xl flex-1 flex-col items-center justify-center gap-5 text-center">
        <Image
          className="h-30 w-auto md:h-50"
          src="/logo-negative.png"
          alt="Swingdrome"
          width={196}
          height={200}
          preload
        />
        <h1 className="max-w-xs text-3xl leading-10 font-semibold tracking-tight">
          Página en construcción
        </h1>
      </main>
    </div>
  );
}
