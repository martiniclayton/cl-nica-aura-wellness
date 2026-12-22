import type {
  ComponentPropsWithRef,
  CSSProperties,
  FormEvent,
  KeyboardEvent as ReactKeyboardEvent,
  MouseEvent as ReactMouseEvent,
  PointerEvent as ReactPointerEvent,
  ReactNode,
} from "react";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/site.css?raw";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Clínica Aura — Odontologia com cuidado e precisão em cada sorriso." },
      { name: "description", content: "Odontologia em São Paulo com avaliação individualizada, lentes de contato dental, implantes, clareamento e cuidado preventivo." },
      { property: "og:title", content: "Clínica Aura — Odontologia com cuidado e precisão" },
      { property: "og:description", content: "Conheça as especialidades odontológicas da Clínica Aura e agende sua avaliação para cuidar da saúde e da harmonia do seu sorriso." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: { importedDocument: { html: { "lang": "pt-BR" }, body: {  } } },
  component: Index,
});

function Index() {
  useImportedLayout();
  useScrollReveal();
  return (
    <BookingProvider>
      <style>{capturedCSS}</style>
      <ImportedHeader />
      <main id="inicio">
        <ImportedSectionNaturalidadeCuidadoEPrecis />
        <ImportedSectionTratamentosEProcedimentosDa />
        <ImportedSectionCadaResultadoComeA />
        <ImportedSectionTratamentosParaRostoE />
        <ImportedSectionResultadosReais />
        <ImportedSectionDraHelenaVasconcelos />
        <ImportedSectionConheAACl />
        <ImportedSectionDoPrimeiroContatoAo />
        <section className="py-16 md:py-24">
          <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
            <figure className="reveal relative isolate flex min-h-[340px] items-center justify-center overflow-hidden rounded-[20px] px-6 py-16 sm:min-h-[420px] sm:px-12">
              <img className={"absolute \x69nset-x-0 -top-[15%] -z-20 h-[130%] w-full object-cover will-change-transform"} style={{ transform: "translate3d(0px, 27.5px, 0px)" }} src={"/site-assets/alinhador-dental.jpg"} alt="Paciente colocando alinhador transparente — foto ilustrativa" loading="lazy" width="1920" height="1280" data-site-import-responsive="546" />
              <div className={"\x62g-scrim-strong absolute inset-0 -z-10"} aria-hidden="true" />
              <blockquote className="type-statement max-w-3xl text-center text-primary-foreground">Quando o cuidado começa com a saúde, a naturalidade aparece em cada sorriso.</blockquote>
            </figure>
          </div>
        </section>
        <ImportedSectionOQueDizemSobre />
        <ImportedSectionPerguntasERespostas />
        <ImportedSectionOndeEstamos />
        <section className={"\x62order-t \x62order-border pt-8 pb-12 md:pt-12 md:pb-16"}>
          <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
            <div className="reveal relative isolate flex min-h-[380px] flex-col items-center justify-center gap-6 overflow-hidden rounded-[20px] px-6 py-16 text-center sm:min-h-[460px] sm:px-12">
              <img className={"absolute \x69nset-x-0 -top-[15%] -z-20 h-[130%] w-full object-cover will-change-transform"} style={{ transform: "translate3d(0px, 51.4px, 0px)" }} src={"/site-assets/consultorio-odontologico.jpg"} alt="Consultório com cadeira e equipamentos odontológicos — foto ilustrativa" loading="lazy" width="1920" height="1280" data-site-import-responsive="748" />
              <div className={"\x62g-scrim-soft absolute inset-0 -z-10"} aria-hidden="true" />
              <span className={"type-eyebrow \x74ext-primary-foreground/\x380"}>Avaliação Individualizada</span>
              <h2 className="type-headline max-w-2xl text-primary-foreground">Vamos cuidar da saúde e da naturalidade do seu sorriso?</h2>
              <BookingButton className={"inline-flex h-12 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 text-sm font-medium tracking-[0.01em] transition-[background-color,color,border-color,transform,box-shadow] duration-200 ease-calm \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x72ing-offset-background \x61ctive:\x73cale-[\x30.\x398] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x62order \x62order-black/\x310 \x62g-white/\x375 text-neutral-900 \x73hadow-sm \x62ackdrop-blur-md \x68over:\x62g-white/\x390 mt-2"} type="button">Agendar avaliação</BookingButton>
            </div>
          </div>
        </section>
      </main>
      <ImportedFooter />
    </BookingProvider>
  );
}

function ImportedHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header data-import-menu-open={menuOpen ? "true" : undefined} className={"fixed z-40 transition-[top,left,right] duration-300 ease-calm \x69nset-x-3 top-3 \x73m:\x69nset-x-5 sm:top-5"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"inset-x-0\",\"top-0\"],\"removed\":[\"inset-x-3\",\"top-3\",\"sm:inset-x-5\",\"sm:top-5\"],\"threshold\":648},\"mobile\":{\"added\":[\"inset-x-0\",\"top-0\"],\"removed\":[\"inset-x-3\",\"top-3\",\"sm:inset-x-5\",\"sm:top-5\"],\"threshold\":633}}"}>
      <div data-import-menu-open={menuOpen ? "true" : undefined} className={`site-header-desktop mx-auto w-full max-w-[1400px] rounded-b-2xl border transition-[background-color,border-color,box-shadow,color] duration-300 ease-calm ${menuOpen ? "border-border/70 bg-background text-foreground shadow-[0_10px_30px_-18px_color-mix(in_oklab,var(--primary)_35%,transparent)] backdrop-blur-md" : "border-transparent bg-transparent text-primary-foreground lg:text-foreground"}`} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"border-border/70\",\"bg-background/75\",\"text-foreground\",\"shadow-[0_10px_30px_-18px_color-mix(in_oklab,var(--primary)_35%,transparent)]\",\"backdrop-blur-md\"],\"removed\":[\"border-transparent\",\"bg-transparent\",\"text-primary-foreground\"],\"threshold\":648},\"mobile\":{\"added\":[\"border-border/70\",\"bg-background/75\",\"text-foreground\",\"shadow-[0_10px_30px_-18px_color-mix(in_oklab,var(--primary)_35%,transparent)]\",\"backdrop-blur-md\"],\"removed\":[\"border-transparent\",\"bg-transparent\",\"text-primary-foreground\"],\"threshold\":633}}"}>
        <div className="grid h-16 grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 sm:px-7 xl:grid-cols-[auto_minmax(0,1fr)_auto]">
          <a className={"flex w-fit items-center \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x75nderline"} href="#inicio">
            <img data-import-menu-open={menuOpen ? "true" : undefined} className={`site-header-logo h-8 w-auto max-w-[140px] [clip-path:inset(0_0_25%_0)] transition-[filter] duration-300 ${menuOpen ? "" : "brightness-0 invert lg:brightness-0 lg:invert-0"}`} src="/site-assets/c853c2c20642cf47-63743d8649b573a84f634811b3831880.png" alt="Clínica Aura" data-site-import-scroll-header={"{\"desktop\":{\"added\":[],\"removed\":[\"brightness-0\",\"invert\"],\"threshold\":648},\"mobile\":{\"added\":[],\"removed\":[\"brightness-0\",\"invert\"],\"threshold\":633}}"} />
          </a>
          <nav className={"hidden \x78l:\x62lock"} aria-label="Navegação principal">
            <ul className="flex items-center justify-center gap-6">
              <li>
                <a className={"text-[0.8125rem] font-normal whitespace-nowrap opacity-80 transition-opacity duration-200 hover:opacity-100 focus-visible:opacity-100 \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x75nderline"} href="#resultados">Antes e depois</a>
              </li>
              <li>
                <a className={"text-[0.8125rem] font-normal whitespace-nowrap opacity-80 transition-opacity duration-200 hover:opacity-100 focus-visible:opacity-100 \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x75nderline"} href="#procedimentos">Especialidades</a>
              </li>
              <li>
                <a className={"text-[0.8125rem] font-normal whitespace-nowrap opacity-80 transition-opacity duration-200 hover:opacity-100 focus-visible:opacity-100 \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x75nderline"} href="#resultados-reais">Resultados reais</a>
              </li>
              <li>
                <a className={"text-[0.8125rem] font-normal whitespace-nowrap opacity-80 transition-opacity duration-200 hover:opacity-100 focus-visible:opacity-100 \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x75nderline"} href="#quem-cuida">Quem cuida de você</a>
              </li>
              <li>
                <a className={"text-[0.8125rem] font-normal whitespace-nowrap opacity-80 transition-opacity duration-200 hover:opacity-100 focus-visible:opacity-100 \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x75nderline"} href="#conheca">Conheça a clínica</a>
              </li>
              <li>
                <a className={"text-[0.8125rem] font-normal whitespace-nowrap opacity-80 transition-opacity duration-200 hover:opacity-100 focus-visible:opacity-100 \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x75nderline"} href="#faq">FAQ</a>
              </li>
              <li>
                <a className={"text-[0.8125rem] font-normal whitespace-nowrap opacity-80 transition-opacity duration-200 hover:opacity-100 focus-visible:opacity-100 \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x75nderline"} href="#localizacao">Localização</a>
              </li>
            </ul>
          </nav>
          <div className="flex items-center justify-end gap-2">
            <BookingButton className={"cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium tracking-[0.01em] transition-[background-color,color,border-color,transform,box-shadow] duration-200 ease-calm \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x72ing-offset-background \x61ctive:\x73cale-[\x30.\x398] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x62order \x62order-black/\x310 \x62g-white/\x375 text-neutral-900 \x73hadow-sm \x62ackdrop-blur-md \x68over:\x62g-white/\x390 hidden h-10 px-5 \x73m:\x69nline-flex"} type="button">Agendar avaliação</BookingButton>
            <BookingButton ref={menuButtonRef} className={"flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors duration-200 \x68over:\x62g-current/\x310 \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-current \x78l:\x68idden"} type="button" aria-expanded={menuOpen} aria-controls="menu-mobile" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} onClick={() => setMenuOpen((open) => !open)}>
              <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {menuOpen ? <><path d="M18 6 6 18" /><path d="m6 6 12 12" /></> : <><path d="M4 5h16" /><path d="M4 12h16" /><path d="M4 19h16" /></>}
              </svg>
            </BookingButton>
          </div>
        </div>
        {menuOpen && (
          <nav id="menu-mobile" aria-label="Menu" className="animate-in fade-in-0 slide-in-from-top-2 border-t border-border/70 px-5 pt-2 pb-5 duration-300 ease-calm sm:px-7">
            <ul className="grid sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3">
              {[
                ["Antes e depois", "#resultados"],
                ["Especialidades", "#procedimentos"],
                ["Resultados reais", "#resultados-reais"],
                ["Quem cuida de você", "#quem-cuida"],
                ["Conheça a clínica", "#conheca"],
                ["Como Funciona", "#clinica"],
                ["Depoimentos", "#depoimentos"],
                ["FAQ", "#faq"],
                ["Localização", "#localizacao"],
              ].map(([label, href]) => (
                <li key={href} className="border-b border-border/70"><a href={href} className="block py-4 text-base font-normal text-foreground" onClick={() => setMenuOpen(false)}>{label}</a></li>
              ))}
            </ul>
            <BookingButton type="button" className="mt-5 inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-black/10 bg-white/75 px-7 text-sm font-medium tracking-[0.01em] whitespace-nowrap text-neutral-900 shadow-sm backdrop-blur-md transition-colors duration-200 hover:bg-white/90 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:hidden" onClick={() => setMenuOpen(false)}>Agendar avaliação</BookingButton>
          </nav>
        )}
      </div>
    </header>
  );
}

function ImportedSectionNaturalidadeCuidadoEPrecis() {
  return (
    <section className="px-3 pt-3 sm:px-5 sm:pt-5" aria-labelledby="hero-title">
      <div className="relative isolate mx-auto flex h-[calc(100svh-1.5rem)] max-h-[820px] min-h-[560px] w-full max-w-[1400px] flex-col items-center justify-end overflow-hidden rounded-[20px] pb-12 sm:h-[calc(100svh-2.5rem)] sm:pb-16 hero-layout lg:grid-cols-2 lg:items-stretch lg:justify-stretch lg:bg-card lg:pb-0">
        <div className="hero-content relative z-10 flex max-w-3xl flex-col items-center gap-7 px-6 pt-16 text-center sm:gap-8 sm:px-9 lg:h-full lg:max-w-none lg:items-start lg:justify-center lg:gap-6 lg:px-12 lg:py-24 lg:text-left xl:px-16">
          <span className={"type-eyebrow hero-rise hero-eyebrow \x74ext-primary-foreground/\x385 lg:text-muted-foreground"} style={{ "--reveal-delay": "150ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>Clínica Aura</span>
          <h1 id="hero-title" className="type-display hero-rise hero-title text-primary-foreground lg:max-w-[12ch] lg:text-foreground" style={{ "--reveal-delay": "300ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>Sorrisos naturais com precisão e cuidado.</h1>
          <p className="type-body hero-rise hero-description max-w-xl text-primary-foreground/85 lg:max-w-lg lg:text-muted-foreground" style={{ "--reveal-delay": "400ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>Odontologia com avaliação individualizada, planejamento cuidadoso e atenção à saúde bucal para valorizar o seu sorriso com naturalidade.</p>
          <BookingButton className={"inline-flex h-12 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 text-sm font-medium tracking-[0.01em] transition-[background-color,color,border-color,transform,box-shadow] duration-200 ease-calm \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x72ing-offset-background \x61ctive:\x73cale-[\x30.\x398] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x62order \x62order-black/\x310 \x62g-white/\x375 text-neutral-900 \x73hadow-sm \x62ackdrop-blur-md \x68over:\x62g-white/\x390 hero-rise hero-button lg:border-primary lg:bg-primary lg:text-primary-foreground lg:hover:bg-primary/90"} style={{ "--reveal-delay": "550ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties} type="button">Agendar avaliação</BookingButton>
        </div>
        <div className="hero-photo absolute inset-0 -z-20 lg:relative lg:inset-auto lg:z-0 lg:min-h-full lg:p-3">
          <img className="size-full object-cover object-top lg:object-[50%_30%]! lg:rounded-[16px]" src="/site-assets/doutor-hero.jpg" alt="Dentista sorrindo, sentado de jaleco branco" width={756} height={1344} fetchPriority="high" />
        </div>
        <div className={"\x62g-scrim-hero hero-scrim absolute inset-0 -z-10 lg:hidden"} aria-hidden="true" />
      </div>
    </section>
  );
}

function ImportedSectionTratamentosEProcedimentosDa() {
  const [paused, setPaused] = useState(false);

  return (
    <section className={"\x62order-b \x62order-border"} aria-label="Tratamentos e procedimentos da clínica">
      <div className="relative">
        <div className={"overflow-hidden \x6dotion-reduce:\x6fverflow-x-auto [mask-image:linear-gradient(to_right,transparent,black_7%,black_86%,transparent_95%)]"}>
          <div className={"marquee-track flex w-max hover:[animation-play-state:paused] \x64ata-[\x70aused=\x74rue]:[\x61nimation-play-state:\x70aused]"} data-paused={paused} style={{ animationDuration: "48s" } as CSSProperties}>
            <div className="flex shrink-0">
              <ul className="flex shrink-0 items-center py-7 sm:py-8">
                <li className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12">Lentes de Contato Dental<span className={"size-1 rounded-full \x62g-input"} aria-hidden="true" /></li>
                <li className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12">Clareamento Dental<span className={"size-1 rounded-full \x62g-input"} aria-hidden="true" /></li>
                <li className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12">Ortodontia<span className={"size-1 rounded-full \x62g-input"} aria-hidden="true" /></li>
                <li className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12">Implantes Dentários<span className={"size-1 rounded-full \x62g-input"} aria-hidden="true" /></li>
                <li className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12">Reabilitação Oral<span className={"size-1 rounded-full \x62g-input"} aria-hidden="true" /></li>
                <li className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12">Odontologia Preventiva<span className={"size-1 rounded-full \x62g-input"} aria-hidden="true" /></li>
                <li className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12">Lentes de Contato Dental<span className={"size-1 rounded-full \x62g-input"} aria-hidden="true" /></li>
                <li className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12">Clareamento Dental<span className={"size-1 rounded-full \x62g-input"} aria-hidden="true" /></li>
                <li className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12">Ortodontia<span className={"size-1 rounded-full \x62g-input"} aria-hidden="true" /></li>
                <li className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12">Implantes Dentários<span className={"size-1 rounded-full \x62g-input"} aria-hidden="true" /></li>
                <li className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12">Reabilitação Oral<span className={"size-1 rounded-full \x62g-input"} aria-hidden="true" /></li>
                <li className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12">Odontologia Preventiva<span className={"size-1 rounded-full \x62g-input"} aria-hidden="true" /></li>
                <li className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12">Lentes de Contato Dental<span className={"size-1 rounded-full \x62g-input"} aria-hidden="true" /></li>
                <li className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12">Clareamento Dental<span className={"size-1 rounded-full \x62g-input"} aria-hidden="true" /></li>
                <li className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12">Ortodontia<span className={"size-1 rounded-full \x62g-input"} aria-hidden="true" /></li>
                <li className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12">Implantes Dentários<span className={"size-1 rounded-full \x62g-input"} aria-hidden="true" /></li>
                <li className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12">Reabilitação Oral<span className={"size-1 rounded-full \x62g-input"} aria-hidden="true" /></li>
                <li className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12">Odontologia Preventiva<span className={"size-1 rounded-full \x62g-input"} aria-hidden="true" /></li>
              </ul>
            </div>
            <div className={"flex shrink-0 \x6dotion-reduce:\x68idden"} aria-hidden="true">
              <ul className="flex shrink-0 items-center py-7 sm:py-8">
                <li className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12">Lentes de Contato Dental<span className={"size-1 rounded-full \x62g-input"} aria-hidden="true" /></li>
                <li className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12">Clareamento Dental<span className={"size-1 rounded-full \x62g-input"} aria-hidden="true" /></li>
                <li className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12">Ortodontia<span className={"size-1 rounded-full \x62g-input"} aria-hidden="true" /></li>
                <li className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12">Implantes Dentários<span className={"size-1 rounded-full \x62g-input"} aria-hidden="true" /></li>
                <li className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12">Reabilitação Oral<span className={"size-1 rounded-full \x62g-input"} aria-hidden="true" /></li>
                <li className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12">Odontologia Preventiva<span className={"size-1 rounded-full \x62g-input"} aria-hidden="true" /></li>
                <li className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12">Lentes de Contato Dental<span className={"size-1 rounded-full \x62g-input"} aria-hidden="true" /></li>
                <li className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12">Clareamento Dental<span className={"size-1 rounded-full \x62g-input"} aria-hidden="true" /></li>
                <li className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12">Ortodontia<span className={"size-1 rounded-full \x62g-input"} aria-hidden="true" /></li>
                <li className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12">Implantes Dentários<span className={"size-1 rounded-full \x62g-input"} aria-hidden="true" /></li>
                <li className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12">Reabilitação Oral<span className={"size-1 rounded-full \x62g-input"} aria-hidden="true" /></li>
                <li className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12">Odontologia Preventiva<span className={"size-1 rounded-full \x62g-input"} aria-hidden="true" /></li>
                <li className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12">Lentes de Contato Dental<span className={"size-1 rounded-full \x62g-input"} aria-hidden="true" /></li>
                <li className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12">Clareamento Dental<span className={"size-1 rounded-full \x62g-input"} aria-hidden="true" /></li>
                <li className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12">Ortodontia<span className={"size-1 rounded-full \x62g-input"} aria-hidden="true" /></li>
                <li className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12">Implantes Dentários<span className={"size-1 rounded-full \x62g-input"} aria-hidden="true" /></li>
                <li className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12">Reabilitação Oral<span className={"size-1 rounded-full \x62g-input"} aria-hidden="true" /></li>
                <li className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12">Odontologia Preventiva<span className={"size-1 rounded-full \x62g-input"} aria-hidden="true" /></li>
              </ul>
            </div>
          </div>
        </div>
        <BookingButton className={"absolute flex size-8 cursor-pointer items-center justify-center rounded-full \x62order \x62order-border \x62g-card/\x385 text-foreground \x62ackdrop-blur-md transition-colors duration-200 \x68over:\x62g-card \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x6dotion-reduce:\x68idden top-1/2 right-3 \x2dtranslate-y-1/\x32 sm:right-5"} type="button" aria-label={paused ? "Retomar faixa de procedimentos" : "Pausar faixa de procedimentos"} onClick={() => setPaused((value) => !value)}>
          <svg className="size-3.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {paused ? <path d="m6 3 14 9-14 9V3Z" /> : <><rect x="14" y="3" width="5" height="18" rx="1" /><rect x="5" y="3" width="5" height="18" rx="1" /></>}
          </svg>
        </BookingButton>
      </div>
    </section>
  );
}

function ImportedSectionCadaResultadoComeA() {
  const [position, setPosition] = useState(50);
  const comparisonRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    const bounds = comparisonRef.current?.getBoundingClientRect();
    if (!bounds) return;
    setPosition(Math.min(100, Math.max(0, ((clientX - bounds.left) / bounds.width) * 100)));
  };
  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    updateFromClientX(event.clientX);
  };
  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) updateFromClientX(event.clientX);
  };
  const handleSliderKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const changes: Record<string, number> = { ArrowLeft: -4, ArrowDown: -4, ArrowRight: 4, ArrowUp: 4 };
    if (event.key in changes) {
      event.preventDefault();
      setPosition((value) => Math.min(100, Math.max(0, value + (changes[event.key] || 0))));
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      setPosition(event.key === "Home" ? 0 : 100);
    }
  };

  return (
    <section className={"\x73croll-mt-24 py-16 md:py-24"} id="resultados">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="flex max-w-xl flex-col gap-4 reveal lg:col-span-5">
          <span className="type-eyebrow text-muted-foreground">Antes e Depois</span>
          <h2 className="type-headline text-foreground">Cada resultado começa com uma avaliação.</h2>
          <p className="type-body text-muted-foreground">A harmonia do sorriso começa com a saúde bucal. Clareamento, lentes e alinhamento exigem avaliação individual e planejamento cuidadoso.</p>
        </div>
        <div className="reveal flex flex-col gap-4 lg:col-span-7" style={{ "--reveal-delay": "120ms" } as CSSProperties}>
          <div ref={comparisonRef} className={"relative aspect-[4/5] w-full \x63ursor-ew-resize touch-pan-y overflow-hidden rounded-[20px] \x62g-muted select-none sm:aspect-square lg:aspect-[6/5]"} onPointerDown={handlePointerDown} onPointerMove={handlePointerMove}>
            <img className={"absolute inset-0 size-full object-cover \x6fbject-[\x350%\x5f30%]"} src={"/site-assets/avaliacao-odontologica.jpg"} alt="Avaliação odontológica com espelho clínico — foto ilustrativa" loading="lazy" draggable="false" width="1152" height="1440" />
            <div className="absolute inset-0" style={{ clipPath: `inset(0px ${100 - position}% 0px 0px)` } as CSSProperties}>
              <img className={"absolute inset-0 size-full object-cover \x6fbject-[\x350%\x5f30%]"} src={"/site-assets/avaliacao-odontologica.jpg"} alt="Avaliação odontológica com espelho clínico — foto ilustrativa" loading="lazy" draggable="false" width="1152" height="1440" />
            </div>
            <span className={"type-eyebrow pointer-events-none absolute top-4 left-4 rounded-full \x62g-card/\x380 px-3 py-1.5 text-foreground \x62ackdrop-blur-md"}>Antes</span>
            <span className={"type-eyebrow pointer-events-none absolute top-4 right-4 rounded-full \x62g-card/\x380 px-3 py-1.5 text-foreground \x62ackdrop-blur-md"}>Depois</span>
            <div className={"absolute \x69nset-y-0 w-px \x2dtranslate-x-1/\x32 \x62g-card \x73hadow-[\x30_0_0_1px_color-mix(\x69n_oklab,\x76ar(\x2d-primary)\x5f10%,\x74ransparent)]"} style={{ left: `${position}%` }}>
              <div className={"absolute top-1/2 left-1/2 flex size-12 \x2dtranslate-x-1/\x32 \x2dtranslate-y-1/\x32 items-center justify-center rounded-full \x62g-card text-foreground \x73hadow-lg transition-transform duration-200 ease-calm \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x68over:\x73cale-105"} role="slider" tabIndex={0} onKeyDown={handleSliderKeyDown} aria-label="Comparar antes e depois" aria-orientation="horizontal" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(position)} aria-valuetext={`${Math.round(position)}% da imagem mostra o antes`}>
                <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 7-5 5 5 5" />
                  <path d="m15 7 5 5-5 5" />
                </svg>
              </div>
            </div>
          </div>
          <p className="text-[0.8125rem] leading-relaxed font-normal text-muted-foreground">Imagem odontológica ilustrativa nos dois lados; não representa um antes e depois clínico. Cada caso é avaliado individualmente e os resultados variam.</p>
        </div>
      </div>
    </section>
  );
}

function treatmentFilterClass(active: boolean) {
  return `h-10 cursor-pointer rounded-full px-5 text-sm font-medium transition-colors duration-200 ease-calm focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`;
}

function ImportedSectionTratamentosParaRostoE() {
  const [category, setCategory] = useState<"Todos" | "Sorriso" | "Reabilitação">("Todos");

  return (
    <section className={"\x73croll-mt-24 py-16 md:py-24"} id="procedimentos">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className={"reveal flex min-w-0 flex-col gap-8 \x6dd:\x66lex-row \x6dd:\x69tems-end \x6dd:\x6austify-between"}>
          <div className="flex max-w-xl flex-col gap-4">
            <span className="type-eyebrow text-muted-foreground">Especialidades</span>
            <h2 className="type-headline text-foreground">Cuidado completo para o seu sorriso</h2>
            <p className="type-body text-muted-foreground">Cada tratamento é planejado após avaliação odontológica, considerando a saúde dos dentes e gengivas, a função mastigatória e seus objetivos.</p>
          </div>
          <div className={"inline-flex shrink-0 self-start rounded-full \x62order \x62order-border \x62g-card p-1 md:self-auto"} role="group" aria-label="Filtrar tratamentos por categoria">
            <BookingButton className={treatmentFilterClass(category === "Todos")} type="button" aria-pressed={category === "Todos"} onClick={() => setCategory("Todos")}>Todos</BookingButton>
            <BookingButton className={treatmentFilterClass(category === "Sorriso")} type="button" aria-pressed={category === "Sorriso"} onClick={() => setCategory("Sorriso")}>Sorriso</BookingButton>
            <BookingButton className={treatmentFilterClass(category === "Reabilitação")} type="button" aria-pressed={category === "Reabilitação"} onClick={() => setCategory("Reabilitação")}>Reabilitação</BookingButton>
          </div>
        </div>
        <ul className="mt-10 grid min-w-0 gap-4 sm:grid-cols-2 md:mt-14 lg:grid-cols-3 lg:gap-5" data-filter={category}>
          <li className="reveal w-full min-w-0 max-w-full" style={{ "--reveal-delay": "0ms" } as CSSProperties}>
            <div className={"\x61nimate-in fade-in-0 slide-in-from-bottom-3 min-w-0 w-full max-w-full \x66ill-mode-both duration-700 ease-calm"} style={{ animationDelay: "0ms", transform: "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotate(0deg)", filter: "blur(0px)", opacity: "1" } as CSSProperties}>
              <article className={"group relative isolate flex aspect-[4/5] min-h-[440px] w-full min-w-0 max-w-full flex-col justify-end overflow-hidden rounded-[20px] \x62g-muted"}>
                <img className={"absolute inset-0 -z-20 h-full w-full max-w-full object-cover transition-transform duration-1000 ease-calm \x67roup-hover:\x73cale-[\x31.\x304]"} src={"/site-assets/avaliacao-odontologica.jpg"} alt="Avaliação odontológica com espelho clínico — foto ilustrativa" width="1200" height="900" loading="lazy" decoding="async" />
                <div className={"\x62g-scrim-card absolute inset-0 -z-10"} aria-hidden="true" />
                <span className={"type-eyebrow absolute left-4 top-4 inline-flex h-7 items-center rounded-full \x62g-card px-3 text-foreground \x73hadow-sm"}>Sorriso</span>
                <div className="flex min-w-0 max-w-full flex-col gap-2 p-6 text-primary-foreground sm:p-7">
                  <h3 className={"type-title min-w-0 \x62reak-words"}>Lentes de Contato Dental</h3>
                  <p className={"type-small min-w-0 \x62reak-words \x74ext-primary-foreground/\x385"}>Laminados cerâmicos para harmonizar forma e proporção dos dentes, quando indicados após avaliação clínica.</p>
                  <BookingButton className={"inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium tracking-[0.01em] transition-[background-color,color,border-color,transform,box-shadow] duration-200 ease-calm \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x72ing-offset-background \x61ctive:\x73cale-[\x30.\x398] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x62order \x62order-black/\x310 \x62g-white/\x375 text-neutral-900 \x73hadow-sm \x62ackdrop-blur-md \x68over:\x62g-white/\x390 mt-4 h-11 self-start px-6"} type="button" aria-label="Agendar avaliação para Lentes de Contato Dental">Agendar avaliação<svg className={"size-4 transition-transform duration-300 ease-calm \x67roup-hover:\x74ranslate-x-1"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></BookingButton>
                </div>
              </article>
            </div>
          </li>
          <li className="reveal w-full min-w-0 max-w-full" style={{ "--reveal-delay": "80ms" } as CSSProperties}>
            <div className={"\x61nimate-in fade-in-0 slide-in-from-bottom-3 min-w-0 w-full max-w-full \x66ill-mode-both duration-700 ease-calm"} style={{ animationDelay: "60ms", transform: "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotate(0deg)", filter: "blur(0px)", opacity: "1" } as CSSProperties}>
              <article className={"group relative isolate flex aspect-[4/5] min-h-[440px] w-full min-w-0 max-w-full flex-col justify-end overflow-hidden rounded-[20px] \x62g-muted"}>
                <img className={"absolute inset-0 -z-20 h-full w-full max-w-full object-cover transition-transform duration-1000 ease-calm \x67roup-hover:\x73cale-[\x31.\x304]"} src={"/site-assets/avaliacao-odontologica.jpg"} alt="Avaliação odontológica com espelho clínico — foto ilustrativa" width="1200" height="900" loading="lazy" decoding="async" />
                <div className={"\x62g-scrim-card absolute inset-0 -z-10"} aria-hidden="true" />
                <span className={"type-eyebrow absolute left-4 top-4 inline-flex h-7 items-center rounded-full \x62g-card px-3 text-foreground \x73hadow-sm"}>Sorriso</span>
                <div className="flex min-w-0 max-w-full flex-col gap-2 p-6 text-primary-foreground sm:p-7">
                  <h3 className={"type-title min-w-0 \x62reak-words"}>Clareamento Dental</h3>
                  <p className={"type-small min-w-0 \x62reak-words \x74ext-primary-foreground/\x385"}>Clareamento supervisionado para cuidar da tonalidade dos dentes, respeitando a saúde bucal e a sensibilidade individual.</p>
                  <BookingButton className={"inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium tracking-[0.01em] transition-[background-color,color,border-color,transform,box-shadow] duration-200 ease-calm \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x72ing-offset-background \x61ctive:\x73cale-[\x30.\x398] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x62order \x62order-black/\x310 \x62g-white/\x375 text-neutral-900 \x73hadow-sm \x62ackdrop-blur-md \x68over:\x62g-white/\x390 mt-4 h-11 self-start px-6"} type="button" aria-label="Agendar avaliação para Clareamento Dental">Agendar avaliação<svg className={"size-4 transition-transform duration-300 ease-calm \x67roup-hover:\x74ranslate-x-1"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></BookingButton>
                </div>
              </article>
            </div>
          </li>
          <li className="reveal w-full min-w-0 max-w-full" style={{ "--reveal-delay": "160ms" } as CSSProperties}>
            <div className={"\x61nimate-in fade-in-0 slide-in-from-bottom-3 min-w-0 w-full max-w-full \x66ill-mode-both duration-700 ease-calm"} style={{ animationDelay: "120ms", transform: "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotate(0deg)", filter: "blur(0px)", opacity: "1" } as CSSProperties}>
              <article className={"group relative isolate flex aspect-[4/5] min-h-[440px] w-full min-w-0 max-w-full flex-col justify-end overflow-hidden rounded-[20px] \x62g-muted"}>
                <img className={"absolute inset-0 -z-20 h-full w-full max-w-full object-cover transition-transform duration-1000 ease-calm \x67roup-hover:\x73cale-[\x31.\x304]"} src={"/site-assets/alinhador-dental.jpg"} alt="Paciente colocando alinhador transparente — foto ilustrativa" width="1200" height="900" loading="lazy" decoding="async" />
                <div className={"\x62g-scrim-card absolute inset-0 -z-10"} aria-hidden="true" />
                <span className={"type-eyebrow absolute left-4 top-4 inline-flex h-7 items-center rounded-full \x62g-card px-3 text-foreground \x73hadow-sm"}>Sorriso</span>
                <div className="flex min-w-0 max-w-full flex-col gap-2 p-6 text-primary-foreground sm:p-7">
                  <h3 className={"type-title min-w-0 \x62reak-words"}>Ortodontia</h3>
                  <p className={"type-small min-w-0 \x62reak-words \x74ext-primary-foreground/\x385"}>Planejamento do alinhamento dos dentes e da mordida, com aparelhos ou alinhadores conforme a indicação clínica.</p>
                  <BookingButton className={"inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium tracking-[0.01em] transition-[background-color,color,border-color,transform,box-shadow] duration-200 ease-calm \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x72ing-offset-background \x61ctive:\x73cale-[\x30.\x398] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x62order \x62order-black/\x310 \x62g-white/\x375 text-neutral-900 \x73hadow-sm \x62ackdrop-blur-md \x68over:\x62g-white/\x390 mt-4 h-11 self-start px-6"} type="button" aria-label="Agendar avaliação para Ortodontia">Agendar avaliação<svg className={"size-4 transition-transform duration-300 ease-calm \x67roup-hover:\x74ranslate-x-1"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></BookingButton>
                </div>
              </article>
            </div>
          </li>
          <li className="reveal w-full min-w-0 max-w-full" style={{ "--reveal-delay": "0ms" } as CSSProperties}>
            <div className={"\x61nimate-in fade-in-0 slide-in-from-bottom-3 min-w-0 w-full max-w-full \x66ill-mode-both duration-700 ease-calm"} style={{ animationDelay: "180ms", transform: "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotate(0deg)", filter: "blur(0px)", opacity: "1" } as CSSProperties}>
              <article className={"group relative isolate flex aspect-[4/5] min-h-[440px] w-full min-w-0 max-w-full flex-col justify-end overflow-hidden rounded-[20px] \x62g-muted"}>
                <img className={"absolute inset-0 -z-20 h-full w-full max-w-full object-cover transition-transform duration-1000 ease-calm \x67roup-hover:\x73cale-[\x31.\x304]"} src={"/site-assets/consultorio-odontologico.jpg"} alt="Consultório com cadeira e equipamentos odontológicos — foto ilustrativa" width="1200" height="900" loading="lazy" decoding="async" />
                <div className={"\x62g-scrim-card absolute inset-0 -z-10"} aria-hidden="true" />
                <span className={"type-eyebrow absolute left-4 top-4 inline-flex h-7 items-center rounded-full \x62g-card px-3 text-foreground \x73hadow-sm"}>Reabilitação</span>
                <div className="flex min-w-0 max-w-full flex-col gap-2 p-6 text-primary-foreground sm:p-7">
                  <h3 className={"type-title min-w-0 \x62reak-words"}>Implantes Dentários</h3>
                  <p className={"type-small min-w-0 \x62reak-words \x74ext-primary-foreground/\x385"}>Reposição de dentes ausentes com planejamento individual, considerando a saúde bucal e as condições ósseas.</p>
                  <BookingButton className={"inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium tracking-[0.01em] transition-[background-color,color,border-color,transform,box-shadow] duration-200 ease-calm \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x72ing-offset-background \x61ctive:\x73cale-[\x30.\x398] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x62order \x62order-black/\x310 \x62g-white/\x375 text-neutral-900 \x73hadow-sm \x62ackdrop-blur-md \x68over:\x62g-white/\x390 mt-4 h-11 self-start px-6"} type="button" aria-label="Agendar avaliação para Implantes Dentários">Agendar avaliação<svg className={"size-4 transition-transform duration-300 ease-calm \x67roup-hover:\x74ranslate-x-1"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></BookingButton>
                </div>
              </article>
            </div>
          </li>
          <li className="reveal w-full min-w-0 max-w-full" style={{ "--reveal-delay": "80ms" } as CSSProperties}>
            <div className={"\x61nimate-in fade-in-0 slide-in-from-bottom-3 min-w-0 w-full max-w-full \x66ill-mode-both duration-700 ease-calm"} style={{ animationDelay: "240ms", transform: "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotate(0deg)", filter: "blur(0px)", opacity: "1" } as CSSProperties}>
              <article className={"group relative isolate flex aspect-[4/5] min-h-[440px] w-full min-w-0 max-w-full flex-col justify-end overflow-hidden rounded-[20px] \x62g-muted"}>
                <img className={"absolute inset-0 -z-20 h-full w-full max-w-full object-cover transition-transform duration-1000 ease-calm \x67roup-hover:\x73cale-[\x31.\x304]"} src={"/site-assets/consultorio-odontologico.jpg"} alt="Consultório com cadeira e equipamentos odontológicos — foto ilustrativa" width="1200" height="900" loading="lazy" decoding="async" />
                <div className={"\x62g-scrim-card absolute inset-0 -z-10"} aria-hidden="true" />
                <span className={"type-eyebrow absolute left-4 top-4 inline-flex h-7 items-center rounded-full \x62g-card px-3 text-foreground \x73hadow-sm"}>Reabilitação</span>
                <div className="flex min-w-0 max-w-full flex-col gap-2 p-6 text-primary-foreground sm:p-7">
                  <h3 className={"type-title min-w-0 \x62reak-words"}>Reabilitação Oral</h3>
                  <p className={"type-small min-w-0 \x62reak-words \x74ext-primary-foreground/\x385"}>Restaurações e próteses planejadas para recuperar conforto, função mastigatória e harmonia do sorriso.</p>
                  <BookingButton className={"inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium tracking-[0.01em] transition-[background-color,color,border-color,transform,box-shadow] duration-200 ease-calm \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x72ing-offset-background \x61ctive:\x73cale-[\x30.\x398] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x62order \x62order-black/\x310 \x62g-white/\x375 text-neutral-900 \x73hadow-sm \x62ackdrop-blur-md \x68over:\x62g-white/\x390 mt-4 h-11 self-start px-6"} type="button" aria-label="Agendar avaliação para Reabilitação Oral">Agendar avaliação<svg className={"size-4 transition-transform duration-300 ease-calm \x67roup-hover:\x74ranslate-x-1"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></BookingButton>
                </div>
              </article>
            </div>
          </li>
          <li className="reveal w-full min-w-0 max-w-full" style={{ "--reveal-delay": "160ms" } as CSSProperties}>
            <div className={"\x61nimate-in fade-in-0 slide-in-from-bottom-3 min-w-0 w-full max-w-full \x66ill-mode-both duration-700 ease-calm"} style={{ animationDelay: "300ms", transform: "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotate(0deg)", filter: "blur(0px)", opacity: "1" } as CSSProperties}>
              <article className={"group relative isolate flex aspect-[4/5] min-h-[440px] w-full min-w-0 max-w-full flex-col justify-end overflow-hidden rounded-[20px] \x62g-muted"}>
                <img className={"absolute inset-0 -z-20 h-full w-full max-w-full object-cover transition-transform duration-1000 ease-calm \x67roup-hover:\x73cale-[\x31.\x304]"} src={"/site-assets/avaliacao-odontologica.jpg"} alt="Avaliação odontológica com espelho clínico — foto ilustrativa" width="1200" height="900" loading="lazy" decoding="async" />
                <div className={"\x62g-scrim-card absolute inset-0 -z-10"} aria-hidden="true" />
                <span className={"type-eyebrow absolute left-4 top-4 inline-flex h-7 items-center rounded-full \x62g-card px-3 text-foreground \x73hadow-sm"}>Reabilitação</span>
                <div className="flex min-w-0 max-w-full flex-col gap-2 p-6 text-primary-foreground sm:p-7">
                  <h3 className={"type-title min-w-0 \x62reak-words"}>Odontologia Preventiva</h3>
                  <p className={"type-small min-w-0 \x62reak-words \x74ext-primary-foreground/\x385"}>Avaliações periódicas, limpeza profissional e orientações de higiene para cuidar de dentes e gengivas.</p>
                  <BookingButton className={"inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium tracking-[0.01em] transition-[background-color,color,border-color,transform,box-shadow] duration-200 ease-calm \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x72ing-offset-background \x61ctive:\x73cale-[\x30.\x398] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x62order \x62order-black/\x310 \x62g-white/\x375 text-neutral-900 \x73hadow-sm \x62ackdrop-blur-md \x68over:\x62g-white/\x390 mt-4 h-11 self-start px-6"} type="button" aria-label="Agendar avaliação para Odontologia Preventiva">Agendar avaliação<svg className={"size-4 transition-transform duration-300 ease-calm \x67roup-hover:\x74ranslate-x-1"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></BookingButton>
                </div>
              </article>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}

function ImportedSectionResultadosReais() {
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const dragStartRef = useRef<{ x: number; offset: number } | null>(null);
  const [offset, setOffset] = useState(0);
  const [paused, setPaused] = useState(false);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    if (paused || dragging || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let previous = performance.now();
    const animate = (now: number) => {
      const elapsed = Math.min(50, now - previous);
      previous = now;
      const track = trackRef.current;
      const halfway = track ? track.scrollWidth / 2 : 0;
      let next = offsetRef.current - elapsed * 0.03;
      if (halfway > 0 && next <= -halfway) next += halfway;
      offsetRef.current = next;
      setOffset(next);
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [paused, dragging]);

  const startDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragStartRef.current = { x: event.clientX, offset: offsetRef.current };
    setDragging(true);
  };
  const moveDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const start = dragStartRef.current;
    if (!start) return;
    const next = start.offset + event.clientX - start.x;
    offsetRef.current = next;
    setOffset(next);
  };
  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    dragStartRef.current = null;
    setDragging(false);
  };

  return (
    <section className={"\x73croll-mt-24 pb-16 md:pb-24"} id="resultados-reais" aria-label="Resultados reais">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="flex max-w-xl flex-col gap-4 reveal mb-10 md:mb-14">
          <span className="type-eyebrow text-muted-foreground">Galeria</span>
          <h2 className="type-headline text-foreground">Resultados reais</h2>
          <p className="type-body text-muted-foreground">Clareamento, lentes, alinhamento e reabilitação são planejados para cada sorriso. As fotos são ilustrativas, não registros de resultados da clínica; cada caso é individual e os resultados variam.</p>
        </div>
      </div>
      <div className="reveal-group">
        <div className="relative">
          <div className="overflow-hidden">
            <div ref={trackRef} className={"flex w-max cursor-grab touch-pan-y will-change-transform select-none \x64ata-[\x64ragging=\x74rue]:\x63ursor-grabbing"} data-dragging={dragging} style={{ transform: `translate3d(${offset}px, 0px, 0px)` }} onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag}>
              <div className="flex shrink-0">
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "0ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/avaliacao-odontologica.jpg"} alt="Avaliação odontológica com espelho clínico — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Clareamento Dental</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "90ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/avaliacao-odontologica.jpg"} alt="Avaliação odontológica com espelho clínico — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Lentes de Contato Dental</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "180ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/consultorio-odontologico.jpg"} alt="Consultório com cadeira e equipamentos odontológicos — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Reabilitação Oral</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "270ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/alinhador-dental.jpg"} alt="Paciente colocando alinhador transparente — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Odontologia Preventiva</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "360ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/avaliacao-odontologica.jpg"} alt="Avaliação odontológica com espelho clínico — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Lentes de Contato Dental</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "360ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/avaliacao-odontologica.jpg"} alt="Avaliação odontológica com espelho clínico — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Clareamento Dental</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "360ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/alinhador-dental.jpg"} alt="Paciente colocando alinhador transparente — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Ortodontia</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "360ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/consultorio-odontologico.jpg"} alt="Consultório com cadeira e equipamentos odontológicos — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Implantes Dentários</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "360ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/consultorio-odontologico.jpg"} alt="Consultório com cadeira e equipamentos odontológicos — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Reabilitação Oral</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "360ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/avaliacao-odontologica.jpg"} alt="Avaliação odontológica com espelho clínico — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Odontologia Preventiva</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "360ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/avaliacao-odontologica.jpg"} alt="Avaliação odontológica com espelho clínico — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Clareamento Dental</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "360ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/avaliacao-odontologica.jpg"} alt="Avaliação odontológica com espelho clínico — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Lentes de Contato Dental</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "360ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/consultorio-odontologico.jpg"} alt="Consultório com cadeira e equipamentos odontológicos — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Reabilitação Oral</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "360ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/alinhador-dental.jpg"} alt="Paciente colocando alinhador transparente — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Odontologia Preventiva</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "360ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/avaliacao-odontologica.jpg"} alt="Avaliação odontológica com espelho clínico — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Lentes de Contato Dental</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "360ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/avaliacao-odontologica.jpg"} alt="Avaliação odontológica com espelho clínico — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Clareamento Dental</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "360ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/alinhador-dental.jpg"} alt="Paciente colocando alinhador transparente — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Ortodontia</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "360ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/consultorio-odontologico.jpg"} alt="Consultório com cadeira e equipamentos odontológicos — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Implantes Dentários</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "360ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/consultorio-odontologico.jpg"} alt="Consultório com cadeira e equipamentos odontológicos — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Reabilitação Oral</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "360ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/avaliacao-odontologica.jpg"} alt="Avaliação odontológica com espelho clínico — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Odontologia Preventiva</figcaption>
                </figure>
              </div>
              <div className="flex shrink-0" aria-hidden="true">
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "0ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/avaliacao-odontologica.jpg"} alt="Avaliação odontológica com espelho clínico — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Clareamento Dental</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "90ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/avaliacao-odontologica.jpg"} alt="Avaliação odontológica com espelho clínico — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Lentes de Contato Dental</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "180ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/consultorio-odontologico.jpg"} alt="Consultório com cadeira e equipamentos odontológicos — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Reabilitação Oral</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "270ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/alinhador-dental.jpg"} alt="Paciente colocando alinhador transparente — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Odontologia Preventiva</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "360ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/avaliacao-odontologica.jpg"} alt="Avaliação odontológica com espelho clínico — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Lentes de Contato Dental</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "360ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/avaliacao-odontologica.jpg"} alt="Avaliação odontológica com espelho clínico — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Clareamento Dental</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "360ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/alinhador-dental.jpg"} alt="Paciente colocando alinhador transparente — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Ortodontia</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "360ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/consultorio-odontologico.jpg"} alt="Consultório com cadeira e equipamentos odontológicos — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Implantes Dentários</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "360ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/consultorio-odontologico.jpg"} alt="Consultório com cadeira e equipamentos odontológicos — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Reabilitação Oral</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "360ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/avaliacao-odontologica.jpg"} alt="Avaliação odontológica com espelho clínico — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Odontologia Preventiva</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "360ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/avaliacao-odontologica.jpg"} alt="Avaliação odontológica com espelho clínico — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Clareamento Dental</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "360ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/avaliacao-odontologica.jpg"} alt="Avaliação odontológica com espelho clínico — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Lentes de Contato Dental</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "360ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/consultorio-odontologico.jpg"} alt="Consultório com cadeira e equipamentos odontológicos — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Reabilitação Oral</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "360ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/alinhador-dental.jpg"} alt="Paciente colocando alinhador transparente — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Odontologia Preventiva</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "360ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/avaliacao-odontologica.jpg"} alt="Avaliação odontológica com espelho clínico — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Lentes de Contato Dental</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "360ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/avaliacao-odontologica.jpg"} alt="Avaliação odontológica com espelho clínico — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Clareamento Dental</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "360ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/alinhador-dental.jpg"} alt="Paciente colocando alinhador transparente — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Ortodontia</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "360ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/consultorio-odontologico.jpg"} alt="Consultório com cadeira e equipamentos odontológicos — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Implantes Dentários</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "360ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/consultorio-odontologico.jpg"} alt="Consultório com cadeira e equipamentos odontológicos — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Reabilitação Oral</figcaption>
                </figure>
                <figure className={"reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden \x62g-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"} style={{ "--reveal-delay": "360ms" } as CSSProperties}>
                  <img className="pointer-events-none size-full object-cover" src={"/site-assets/avaliacao-odontologica.jpg"} alt="Avaliação odontológica com espelho clínico — foto ilustrativa" loading="lazy" width="1104" height="1472" draggable="false" />
                  <figcaption className={"absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md sm:bottom-5 sm:left-5"}>Odontologia Preventiva</figcaption>
                </figure>
              </div>
            </div>
          </div>
          <BookingButton className={"absolute flex size-8 cursor-pointer items-center justify-center rounded-full \x62order \x62order-border \x62g-card/\x385 text-foreground \x62ackdrop-blur-md transition-colors duration-200 \x68over:\x62g-card \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x6dotion-reduce:\x68idden top-3 right-3 sm:top-5 sm:right-5"} type="button" aria-label={paused ? "Retomar galeria de fotos" : "Pausar galeria de fotos"} onClick={() => setPaused((value) => !value)}>
            <svg className="size-3.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {paused ? <path d="m6 3 14 9-14 9V3Z" /> : <><rect x="14" y="3" width="5" height="18" rx="1" /><rect x="5" y="3" width="5" height="18" rx="1" /></>}
            </svg>
          </BookingButton>
        </div>
      </div>
    </section>
  );
}

function useCountUp(target: number) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(target);
      return;
    }
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const animate = (now: number) => {
        const progress = Math.min(1, (now - start) / 1400);
        setValue(Math.round(target * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) frame = requestAnimationFrame(animate);
      };
      frame = requestAnimationFrame(animate);
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target]);

  return { ref, value };
}

function ImportedSectionDraHelenaVasconcelos() {
  const years = useCountUp(6);
  const procedures = useCountUp(3);

  return (
    <section className={"\x73croll-mt-24 \x62order-y \x62order-border \x62g-card py-16 md:py-24"} id="quem-cuida">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 grid min-w-0 items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="reveal flex flex-col gap-4 lg:col-span-5">
          <span className={"type-eyebrow text-muted-foreground \x6cg:\x68idden"}>Quem cuida de você</span>
          <div className={"aspect-[4/5] overflow-hidden rounded-[20px] \x62g-muted"}>
            <img className={"size-full object-cover \x6fbject-top"} src={"/site-assets/dentista-aura.jpg"} alt="Profissional de odontologia — foto ilustrativa" loading="lazy" width="1152" height="1440" />
          </div>
        </div>
        <div className="reveal flex flex-col gap-8 lg:col-span-7" style={{ "--reveal-delay": "120ms" } as CSSProperties}>
          <div className="flex max-w-xl flex-col gap-4">
            <span className={"type-eyebrow text-muted-foreground hidden \x6cg:\x62lock"}>Quem cuida de você</span>
            <h2 className="type-headline text-foreground">Equipe odontológica</h2>
            <div className="flex flex-col gap-1">
              <span className="type-title text-foreground">Cuidado clínico e planejamento odontológico</span>
              <span className="type-small text-muted-foreground">Responsabilidade técnica em Odontologia · registro profissional no CRO-SP</span>
            </div>
            <p className="type-body text-muted-foreground">O cuidado odontológico começa com uma escuta atenta e uma avaliação de dentes, gengivas e mordida. O planejamento considera sua saúde bucal, sua rotina e seus objetivos, com explicações claras sobre indicações, alternativas e acompanhamento.</p>
          </div>
          <dl className={"grid max-w-xl min-w-0 grid-cols-2 items-start gap-6 \x62order-y \x62order-border py-6"}>
            <div className="flex min-w-0 flex-col items-start gap-1.5">
              <dt className={"type-small min-w-0 \x62reak-words text-muted-foreground"}>especialidades odontológicas</dt>
              <dd className={"\x6frder-first min-w-0 \x62reak-words \x74ext-[\x63lamp(\x32rem,\x31.\x36rem+\x31.\x36vw,\x33rem)] leading-none font-light tracking-tight text-foreground"}>
                <span ref={years.ref} className="tabular-nums" aria-hidden="true">{years.value}</span>
                <span className={"\x73r-only"}>6</span>
              </dd>
            </div>
            <div className="flex min-w-0 flex-col items-start gap-1.5">
              <dt className={"type-small min-w-0 \x62reak-words text-muted-foreground"}>etapas de cuidado</dt>
              <dd className={"\x6frder-first min-w-0 \x62reak-words \x74ext-[\x63lamp(\x32rem,\x31.\x36rem+\x31.\x36vw,\x33rem)] leading-none font-light tracking-tight text-foreground"}>
                <span ref={procedures.ref} className="tabular-nums" aria-hidden="true">{new Intl.NumberFormat("pt-BR").format(procedures.value)}</span>
                <span className={"\x73r-only"}>3</span>
              </dd>
            </div>
          </dl>
          <div className="flex max-w-xl flex-col gap-4">
            <h3 className="type-eyebrow text-muted-foreground">Áreas de cuidado odontológico</h3>
            <ul className="flex flex-col gap-3">
              <li className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3">
                <span className={"mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full \x62g-primary text-primary-foreground"}>
                  <svg className="size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span className="type-small text-foreground">Odontologia clínica e prevenção</span>
              </li>
              <li className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3">
                <span className={"mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full \x62g-primary text-primary-foreground"}>
                  <svg className="size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span className="type-small text-foreground">Planejamento estético do sorriso</span>
              </li>
              <li className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3">
                <span className={"mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full \x62g-primary text-primary-foreground"}>
                  <svg className="size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span className="type-small text-foreground">Clareamento e lentes de contato dental</span>
              </li>
              <li className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3">
                <span className={"mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full \x62g-primary text-primary-foreground"}>
                  <svg className="size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span className="type-small text-foreground">Ortodontia e alinhamento da mordida</span>
              </li>
              <li className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3">
                <span className={"mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full \x62g-primary text-primary-foreground"}>
                  <svg className="size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span className="type-small text-foreground">Implantes e reabilitação oral</span>
              </li>
              <li className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3">
                <span className={"mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full \x62g-primary text-primary-foreground"}>
                  <svg className="size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span className="type-small text-foreground">Orientações de higiene e acompanhamento</span>
              </li>
            </ul>
          </div>
          <div>
            <BookingButton className={"inline-flex h-12 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 text-sm font-medium tracking-[0.01em] transition-[background-color,color,border-color,transform,box-shadow] duration-200 ease-calm \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x72ing-offset-background \x61ctive:\x73cale-[\x30.\x398] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x62order \x62order-black/\x310 \x62g-white/\x375 text-neutral-900 \x73hadow-sm \x62ackdrop-blur-md \x68over:\x62g-white/\x390"} type="button">Agendar avaliação</BookingButton>
          </div>
        </div>
      </div>
    </section>
  );
}

const CLINIC_PHOTOS = [
  { name: "Recepção", src: "/site-assets/f60bfddd5c994add.jpg", alt: "Recepção ampla e clara, com poltronas e um jardim interno" },
  { name: "Entrada", src: "/site-assets/5f9ecb9d92f9c2c7.jpg", alt: "Hall de entrada com poltronas e portas de vidro" },
  { name: "Sala de avaliação", src: "/site-assets/33ab2839f7799720.jpg", alt: "Consultório com mesa de atendimento e poltronas" },
  { name: "Sala de atendimento", src: "/site-assets/consultorio-odontologico.jpg", alt: "Consultório odontológico — foto ilustrativa" },
  { name: "Consultório odontológico", src: "/site-assets/consultorio-odontologico.jpg", alt: "Consultório odontológico — foto ilustrativa" },
  { name: "Sala de planejamento", src: "/site-assets/consultorio-odontologico.jpg", alt: "Planejamento odontológico — foto ilustrativa" },
  { name: "Sala de espera", src: "/site-assets/305e72712409764f.jpg", alt: "Ambiente de espera com poltrona e bancada" },
  { name: "Coffee", src: "/site-assets/809590311977b2a0.jpg", alt: "Cantinho do café com máquina e xícaras" },
];

function ImportedSectionConheAACl() {
  const stripRef = useRef<HTMLUListElement>(null);
  const lightboxOpenerRef = useRef<HTMLElement | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const goToPhoto = (index: number) => {
    const bounded = Math.min(CLINIC_PHOTOS.length - 1, Math.max(0, index));
    setSelectedPhoto(bounded);
    const strip = stripRef.current;
    const item = strip?.children.item(bounded) as HTMLElement | null;
    if (strip && item) strip.scrollTo({ left: item.offsetLeft - strip.offsetLeft, behavior: "smooth" });
  };
  const handleGalleryClick = (event: ReactMouseEvent<HTMLElement>) => {
    const button = (event.target as HTMLElement).closest("button");
    const label = button?.getAttribute("aria-label") || "";
    if (label.startsWith("Ampliar foto: ")) {
      const index = CLINIC_PHOTOS.findIndex((photo) => label === `Ampliar foto: ${photo.name}`);
      if (index >= 0) {
        lightboxOpenerRef.current = button;
        setLightboxIndex(index);
      }
    } else if (label.startsWith("Ir para a foto ")) {
      const index = Number(label.match(/\d+/)?.[0]) - 1;
      if (Number.isFinite(index)) goToPhoto(index);
    } else if (label === "Fotos anteriores") {
      stripRef.current?.scrollBy({ left: -(stripRef.current.clientWidth * 0.8), behavior: "smooth" });
    } else if (label === "Próximas fotos") {
      stripRef.current?.scrollBy({ left: stripRef.current.clientWidth * 0.8, behavior: "smooth" });
    }
  };
  const closeLightbox = () => {
    setLightboxIndex(null);
    requestAnimationFrame(() => lightboxOpenerRef.current?.focus());
  };

  return (
    <section className={"\x73croll-mt-24 pt-16 pb-8 md:pt-24 md:pb-12"} id="conheca" data-selected-photo={selectedPhoto}>
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="flex max-w-xl flex-col gap-4 reveal">
          <span className="type-eyebrow text-muted-foreground">Nosso espaço</span>
          <h2 className="type-headline text-foreground">Conheça a clínica</h2>
          <p className="type-body text-muted-foreground">Conforto, privacidade e cuidado em cada etapa da consulta odontológica. A galeria combina ambientes da página original e fotos odontológicas ilustrativas.</p>
        </div>
        <div className="reveal-group relative mt-10 md:mt-14" onClick={handleGalleryClick}>
          <ul ref={stripRef} className={"flex \x73nap-x \x73nap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] lg:gap-5"} aria-label="Fotos do espaço da clínica" onScroll={(event) => {
            const strip = event.currentTarget;
            const items = Array.from(strip.children) as HTMLElement[];
            const nearest = items.reduce((best, item, index) => Math.abs(item.offsetLeft - strip.offsetLeft - strip.scrollLeft) < best.distance ? { index, distance: Math.abs(item.offsetLeft - strip.offsetLeft - strip.scrollLeft) } : best, { index: 0, distance: Number.POSITIVE_INFINITY });
            setSelectedPhoto(nearest.index);
          }}>
            <li className={"reveal-mask shrink-0 basis-[84%] \x73nap-start sm:basis-[calc((100%-1rem)/2)] lg:basis-[calc((100%-2.5rem)/3)]"} style={{ "--reveal-delay": "0ms" } as CSSProperties}>
              <BookingButton className={"group relative block aspect-[4/5] w-full \x63ursor-zoom-in overflow-hidden rounded-[20px] \x62g-muted \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2"} type="button" aria-label="Ampliar foto: Recepção">
                <img className={"size-full object-cover transition-transform duration-700 ease-calm \x67roup-hover:\x73cale-[\x31.\x303]"} src="/site-assets/f60bfddd5c994add.jpg" alt="Recepção ampla e clara, com poltronas e um jardim interno" loading="lazy" width="1600" height="1200" />
                <span className={"absolute bottom-4 left-4 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md"}>Recepção</span>
              </BookingButton>
            </li>
            <li className={"reveal-mask shrink-0 basis-[84%] \x73nap-start sm:basis-[calc((100%-1rem)/2)] lg:basis-[calc((100%-2.5rem)/3)]"} style={{ "--reveal-delay": "90ms" } as CSSProperties}>
              <BookingButton className={"group relative block aspect-[4/5] w-full \x63ursor-zoom-in overflow-hidden rounded-[20px] \x62g-muted \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2"} type="button" aria-label="Ampliar foto: Entrada">
                <img className={"size-full object-cover transition-transform duration-700 ease-calm \x67roup-hover:\x73cale-[\x31.\x303]"} src="/site-assets/5f9ecb9d92f9c2c7.jpg" alt="Hall de entrada com poltronas e portas de vidro" loading="lazy" width="1600" height="1200" />
                <span className={"absolute bottom-4 left-4 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md"}>Entrada</span>
              </BookingButton>
            </li>
            <li className={"reveal-mask shrink-0 basis-[84%] \x73nap-start sm:basis-[calc((100%-1rem)/2)] lg:basis-[calc((100%-2.5rem)/3)]"} style={{ "--reveal-delay": "180ms" } as CSSProperties}>
              <BookingButton className={"group relative block aspect-[4/5] w-full \x63ursor-zoom-in overflow-hidden rounded-[20px] \x62g-muted \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2"} type="button" aria-label="Ampliar foto: Sala de avaliação">
                <img className={"size-full object-cover transition-transform duration-700 ease-calm \x67roup-hover:\x73cale-[\x31.\x303]"} src="/site-assets/33ab2839f7799720.jpg" alt="Consultório com mesa de atendimento e poltronas" loading="lazy" width="1600" height="1200" />
                <span className={"absolute bottom-4 left-4 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md"}>Sala de avaliação</span>
              </BookingButton>
            </li>
            <li className={"reveal-mask shrink-0 basis-[84%] \x73nap-start sm:basis-[calc((100%-1rem)/2)] lg:basis-[calc((100%-2.5rem)/3)]"} style={{ "--reveal-delay": "270ms" } as CSSProperties}>
              <BookingButton className={"group relative block aspect-[4/5] w-full \x63ursor-zoom-in overflow-hidden rounded-[20px] \x62g-muted \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2"} type="button" aria-label="Ampliar foto: Sala de atendimento">
                <img className={"size-full object-cover transition-transform duration-700 ease-calm \x67roup-hover:\x73cale-[\x31.\x303]"} src={"/site-assets/consultorio-odontologico.jpg"} alt="Consultório com cadeira e equipamentos odontológicos — foto ilustrativa" loading="lazy" width="1600" height="1200" />
                <span className={"absolute bottom-4 left-4 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md"}>Sala de atendimento</span>
              </BookingButton>
            </li>
            <li className={"reveal-mask shrink-0 basis-[84%] \x73nap-start sm:basis-[calc((100%-1rem)/2)] lg:basis-[calc((100%-2.5rem)/3)]"} style={{ "--reveal-delay": "270ms" } as CSSProperties}>
              <BookingButton className={"group relative block aspect-[4/5] w-full \x63ursor-zoom-in overflow-hidden rounded-[20px] \x62g-muted \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2"} type="button" aria-label="Ampliar foto: Consultório odontológico">
                <img className={"size-full object-cover transition-transform duration-700 ease-calm \x67roup-hover:\x73cale-[\x31.\x303]"} src={"/site-assets/consultorio-odontologico.jpg"} alt="Consultório com cadeira e equipamentos odontológicos — foto ilustrativa" loading="lazy" width="1600" height="1200" />
                <span className={"absolute bottom-4 left-4 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md"}>Consultório odontológico</span>
              </BookingButton>
            </li>
            <li className={"reveal-mask shrink-0 basis-[84%] \x73nap-start sm:basis-[calc((100%-1rem)/2)] lg:basis-[calc((100%-2.5rem)/3)]"} style={{ "--reveal-delay": "270ms" } as CSSProperties}>
              <BookingButton className={"group relative block aspect-[4/5] w-full \x63ursor-zoom-in overflow-hidden rounded-[20px] \x62g-muted \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2"} type="button" aria-label="Ampliar foto: Sala de planejamento">
                <img className={"size-full object-cover transition-transform duration-700 ease-calm \x67roup-hover:\x73cale-[\x31.\x303]"} src={"/site-assets/consultorio-odontologico.jpg"} alt="Consultório com cadeira e equipamentos odontológicos — foto ilustrativa" loading="lazy" width="1600" height="1200" />
                <span className={"absolute bottom-4 left-4 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md"}>Sala de planejamento</span>
              </BookingButton>
            </li>
            <li className={"reveal-mask shrink-0 basis-[84%] \x73nap-start sm:basis-[calc((100%-1rem)/2)] lg:basis-[calc((100%-2.5rem)/3)]"} style={{ "--reveal-delay": "270ms" } as CSSProperties}>
              <BookingButton className={"group relative block aspect-[4/5] w-full \x63ursor-zoom-in overflow-hidden rounded-[20px] \x62g-muted \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2"} type="button" aria-label="Ampliar foto: Sala de espera">
                <img className={"size-full object-cover transition-transform duration-700 ease-calm \x67roup-hover:\x73cale-[\x31.\x303]"} src="/site-assets/305e72712409764f.jpg" alt="Ambiente de espera com poltrona e bancada" loading="lazy" width="1600" height="1200" />
                <span className={"absolute bottom-4 left-4 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md"}>Sala de espera</span>
              </BookingButton>
            </li>
            <li className={"reveal-mask shrink-0 basis-[84%] \x73nap-start sm:basis-[calc((100%-1rem)/2)] lg:basis-[calc((100%-2.5rem)/3)]"} style={{ "--reveal-delay": "270ms" } as CSSProperties}>
              <BookingButton className={"group relative block aspect-[4/5] w-full \x63ursor-zoom-in overflow-hidden rounded-[20px] \x62g-muted \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2"} type="button" aria-label="Ampliar foto: Coffee">
                <img className={"size-full object-cover transition-transform duration-700 ease-calm \x67roup-hover:\x73cale-[\x31.\x303]"} src="/site-assets/809590311977b2a0.jpg" alt="Cantinho do café com máquina e xícaras" loading="lazy" width="1600" height="1200" />
                <span className={"absolute bottom-4 left-4 inline-flex h-8 items-center rounded-full \x62g-card/\x390 px-4 text-[0.8125rem] font-medium text-foreground \x73hadow-sm \x62ackdrop-blur-md"}>Coffee</span>
              </BookingButton>
            </li>
          </ul>
          <BookingButton className={"flex size-11 cursor-pointer items-center justify-center rounded-full \x62order \x62order-border \x62g-card text-foreground \x73hadow-sm transition-[opacity,background-color] duration-200 \x68over:\x62g-secondary \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x64isabled:\x70ointer-events-none disabled:opacity-0 absolute top-1/2 left-3 \x2dtranslate-y-1/\x32 lg:-left-5"} type="button" disabled={selectedPhoto === 0} aria-label="Fotos anteriores">
            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </BookingButton>
          <BookingButton className={"flex size-11 cursor-pointer items-center justify-center rounded-full \x62order \x62order-border \x62g-card text-foreground \x73hadow-sm transition-[opacity,background-color] duration-200 \x68over:\x62g-secondary \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x64isabled:\x70ointer-events-none disabled:opacity-0 absolute top-1/2 right-3 \x2dtranslate-y-1/\x32 lg:-right-5"} type="button" disabled={selectedPhoto === CLINIC_PHOTOS.length - 1} aria-label="Próximas fotos">
            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </BookingButton>
        </div>
        <ul className={"reveal mt-4 flex gap-2 overflow-x-auto p-1 [scrollbar-width:none] sm:gap-3 \x6cg:\x6austify-center"} aria-label="Miniaturas" onClick={handleGalleryClick}>
          <li className="shrink-0">
            <BookingButton className={"block aspect-[4/3] w-16 cursor-pointer overflow-hidden rounded-lg \x62g-muted transition-opacity duration-200 \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 sm:w-20 opacity-100 \x72ing-2 \x72ing-primary \x72ing-offset-2 \x72ing-offset-background"} type="button" aria-label="Ir para a foto 1: Recepção" aria-current={selectedPhoto === 0}>
              <img className="size-full object-cover" src="/site-assets/f60bfddd5c994add.jpg" alt="" loading="lazy" width="160" height="120" />
            </BookingButton>
          </li>
          <li className="shrink-0">
            <BookingButton className={"block aspect-[4/3] w-16 cursor-pointer overflow-hidden rounded-lg \x62g-muted transition-opacity duration-200 \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 sm:w-20 opacity-55 hover:opacity-100"} type="button" aria-label="Ir para a foto 2: Entrada" aria-current={selectedPhoto === 1}>
              <img className="size-full object-cover" src="/site-assets/5f9ecb9d92f9c2c7.jpg" alt="" loading="lazy" width="160" height="120" />
            </BookingButton>
          </li>
          <li className="shrink-0">
            <BookingButton className={"block aspect-[4/3] w-16 cursor-pointer overflow-hidden rounded-lg \x62g-muted transition-opacity duration-200 \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 sm:w-20 opacity-55 hover:opacity-100"} type="button" aria-label="Ir para a foto 3: Sala de avaliação" aria-current={selectedPhoto === 2}>
              <img className="size-full object-cover" src="/site-assets/33ab2839f7799720.jpg" alt="" loading="lazy" width="160" height="120" />
            </BookingButton>
          </li>
          <li className="shrink-0">
            <BookingButton className={"block aspect-[4/3] w-16 cursor-pointer overflow-hidden rounded-lg \x62g-muted transition-opacity duration-200 \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 sm:w-20 opacity-55 hover:opacity-100"} type="button" aria-label="Ir para a foto 4: Sala de atendimento" aria-current={selectedPhoto === 3}>
              <img className="size-full object-cover" src={"/site-assets/consultorio-odontologico.jpg"} alt="Consultório com cadeira e equipamentos odontológicos — foto ilustrativa" loading="lazy" width="160" height="120" />
            </BookingButton>
          </li>
          <li className="shrink-0">
            <BookingButton className={"block aspect-[4/3] w-16 cursor-pointer overflow-hidden rounded-lg \x62g-muted transition-opacity duration-200 \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 sm:w-20 opacity-55 hover:opacity-100"} type="button" aria-label="Ir para a foto 5: Consultório odontológico" aria-current={selectedPhoto === 4}>
              <img className="size-full object-cover" src={"/site-assets/consultorio-odontologico.jpg"} alt="Consultório com cadeira e equipamentos odontológicos — foto ilustrativa" loading="lazy" width="160" height="120" />
            </BookingButton>
          </li>
          <li className="shrink-0">
            <BookingButton className={"block aspect-[4/3] w-16 cursor-pointer overflow-hidden rounded-lg \x62g-muted transition-opacity duration-200 \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 sm:w-20 opacity-55 hover:opacity-100"} type="button" aria-label="Ir para a foto 6: Sala de planejamento" aria-current={selectedPhoto === 5}>
              <img className="size-full object-cover" src={"/site-assets/consultorio-odontologico.jpg"} alt="Consultório com cadeira e equipamentos odontológicos — foto ilustrativa" loading="lazy" width="160" height="120" />
            </BookingButton>
          </li>
          <li className="shrink-0">
            <BookingButton className={"block aspect-[4/3] w-16 cursor-pointer overflow-hidden rounded-lg \x62g-muted transition-opacity duration-200 \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 sm:w-20 opacity-55 hover:opacity-100"} type="button" aria-label="Ir para a foto 7: Sala de espera" aria-current={selectedPhoto === 6}>
              <img className="size-full object-cover" src="/site-assets/305e72712409764f.jpg" alt="" loading="lazy" width="160" height="120" />
            </BookingButton>
          </li>
          <li className="shrink-0">
            <BookingButton className={"block aspect-[4/3] w-16 cursor-pointer overflow-hidden rounded-lg \x62g-muted transition-opacity duration-200 \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 sm:w-20 opacity-55 hover:opacity-100"} type="button" aria-label="Ir para a foto 8: Coffee" aria-current={selectedPhoto === 7}>
              <img className="size-full object-cover" src="/site-assets/809590311977b2a0.jpg" alt="" loading="lazy" width="160" height="120" />
            </BookingButton>
          </li>
        </ul>
        <div className={"reveal \x73croll-mt-24 mt-14 grid gap-10 \x62order-t \x62order-border pt-12 md:mt-20 md:pt-16 lg:grid-cols-[minmax(0,9fr)_minmax(0,11fr)] lg:gap-16"} id="sobre-clinica">
          <div className="flex flex-col gap-5">
            <h3 className="type-headline text-foreground">Cuidado com técnica, escuta e sem pressa</h3>
            <p className="type-body text-muted-foreground">Cada consulta começa ouvindo você e avaliando a saúde dos dentes, gengivas e mordida. O planejamento clínico e digital, quando indicado, orienta decisões compartilhadas para preservar função e naturalidade.</p>
            <div className={"mt-3 flex flex-col gap-3 \x73m:\x66lex-row"}>
              <BookingButton className={"inline-flex h-12 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 text-sm font-medium tracking-[0.01em] transition-[background-color,color,border-color,transform,box-shadow] duration-200 ease-calm \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x72ing-offset-background \x61ctive:\x73cale-[\x30.\x398] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x62order \x62order-black/\x310 \x62g-white/\x375 text-neutral-900 \x73hadow-sm \x62ackdrop-blur-md \x68over:\x62g-white/\x390"} type="button">Agendar avaliação</BookingButton>
              <a className={"inline-flex h-12 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 text-sm font-medium tracking-[0.01em] transition-[background-color,color,border-color,transform,box-shadow] duration-200 ease-calm \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x72ing-offset-background \x61ctive:\x73cale-[\x30.\x398] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x62order \x62order-input bg-transparent text-foreground \x68over:\x62order-foreground"} href="#procedimentos">Conhecer tratamentos</a>
            </div>
          </div>
          <ul className="flex flex-col" aria-label="Diferenciais da clínica">
            <li className={"grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 \x62order-t \x62order-border py-5 \x6cast:\x62order-b"}>
              <span className={"mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full \x62g-primary text-primary-foreground"}>
                <svg className="size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <span className="type-small text-foreground">Avaliação odontológica antes de indicar qualquer tratamento.</span>
            </li>
            <li className={"grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 \x62order-t \x62order-border py-5 \x6cast:\x62order-b"}>
              <span className={"mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full \x62g-primary text-primary-foreground"}>
                <svg className="size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <span className="type-small text-foreground">Atendimento com hora marcada, tempo dedicado e ambiente privativo.</span>
            </li>
            <li className={"grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 \x62order-t \x62order-border py-5 \x6cast:\x62order-b"}>
              <span className={"mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full \x62g-primary text-primary-foreground"}>
                <svg className="size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <span className="type-small text-foreground">Orientações claras sobre indicações, etapas e cuidados prévios.</span>
            </li>
            <li className={"grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 \x62order-t \x62order-border py-5 \x6cast:\x62order-b"}>
              <span className={"mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full \x62g-primary text-primary-foreground"}>
                <svg className="size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <span className="type-small text-foreground">Acompanhamento próximo e revisões programadas no pós-procedimento.</span>
            </li>
          </ul>
        </div>
      </div>
      {lightboxIndex !== null && <ClinicLightbox index={lightboxIndex} onChange={setLightboxIndex} onClose={closeLightbox} />}
    </section>
  );
}

function ImportedSectionDoPrimeiroContatoAo() {
  return (
    <section className={"\x73croll-mt-24 \x62order-y \x62order-border \x62g-card py-16 md:py-24"} id="clinica">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="flex max-w-xl flex-col gap-4 reveal">
          <span className="type-eyebrow text-muted-foreground">Como Funciona</span>
          <h2 className="type-headline text-foreground">Do primeiro contato ao cuidado contínuo</h2>
          <p className="type-body text-muted-foreground">Cada etapa da sua jornada é conduzida com clareza, acolhimento e tempo dedicado para ouvir você sem pressa.</p>
        </div>
        <ol className="mt-10 grid md:mt-14 md:grid-cols-3 md:gap-10">
          <li className={"reveal flex flex-col gap-3 \x62order-t \x62order-border py-7 md:py-8"} style={{ "--reveal-delay": "0ms" } as CSSProperties}>
            <span className="type-eyebrow text-muted-foreground">01</span>
            <h3 className="type-title mt-3 text-foreground">Avaliação individualizada</h3>
            <p className="type-small text-muted-foreground">Escuta dos seus objetivos e avaliação dos dentes, gengivas e mordida, com exames complementares quando necessários.</p>
          </li>
          <li className={"reveal flex flex-col gap-3 \x62order-t \x62order-border py-7 md:py-8"} style={{ "--reveal-delay": "140ms" } as CSSProperties}>
            <span className="type-eyebrow text-muted-foreground">02</span>
            <h3 className="type-title mt-3 text-foreground">Plano personalizado</h3>
            <p className="type-small text-muted-foreground">Planejamento clínico e digital, quando indicado, com alternativas de tratamento, etapas, prazos e valores apresentados com clareza.</p>
          </li>
          <li className={"reveal flex flex-col gap-3 \x62order-t \x62order-border py-7 md:py-8"} style={{ "--reveal-delay": "280ms" } as CSSProperties}>
            <span className="type-eyebrow text-muted-foreground">03</span>
            <h3 className="type-title mt-3 text-foreground">Execução com acompanhamento</h3>
            <p className="type-small text-muted-foreground">Tratamento odontológico com orientações específicas, revisões programadas e acompanhamento da saúde bucal no pós-procedimento.</p>
          </li>
        </ol>
        <div className="mt-6 md:mt-10">
          <BookingButton className={"inline-flex h-12 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 text-sm font-medium tracking-[0.01em] transition-[background-color,color,border-color,transform,box-shadow] duration-200 ease-calm \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x72ing-offset-background \x61ctive:\x73cale-[\x30.\x398] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x62order \x62order-black/\x310 \x62g-white/\x375 text-neutral-900 \x73hadow-sm \x62ackdrop-blur-md \x68over:\x62g-white/\x390"} type="button">Agendar avaliação</BookingButton>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionOQueDizemSobre() {
  return (
    <section className={"\x73croll-mt-24 \x62order-y \x62order-border \x62g-card py-16 md:py-24"} id="depoimentos">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className={"reveal flex flex-col gap-8 \x6cg:\x66lex-row \x6cg:\x69tems-end \x6cg:\x6austify-between"}>
          <div className="flex max-w-xl flex-col gap-4">
            <span className="type-eyebrow text-muted-foreground">Depoimentos de Pacientes</span>
            <h2 className="type-headline text-foreground">O que dizem sobre nós</h2>
            <p className="type-body text-muted-foreground">Conteúdo ilustrativo sobre a experiência de cuidado odontológico; os textos abaixo não são depoimentos reais de pacientes.</p>
          </div>
          <div className={"flex flex-col gap-5 rounded-[20px] \x62order \x62order-border bg-background p-6 \x73m:\x66lex-row \x73m:\x69tems-center sm:gap-7 sm:p-7 lg:shrink-0"}>
            <div className="flex items-center gap-5">
              <span className={"\x74ext-[\x63lamp(\x32.\x375rem,\x32.\x32rem+\x32vw,\x33.\x375rem)] leading-none font-light tracking-tight text-foreground"}>—</span>
              <div className="flex flex-col gap-1.5">
                <span className={"flex items-center gap-0.5 text-rating [&>\x73vg]:\x73ize-5"} role="img" aria-label="5 de 5 estrelas">
                  <svg className={"size-4 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                  <svg className={"size-4 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                  <svg className={"size-4 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                  <svg className={"size-4 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                  <svg className={"size-4 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                </span>
                <span className="type-small flex items-center gap-2 text-muted-foreground"><svg className="size-4 shrink-0" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" /><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" /><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" /><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" /></svg>Sem avaliações odontológicas verificadas</span>
              </div>
            </div>
            <a className={"inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium tracking-[0.01em] transition-[background-color,color,border-color,transform,box-shadow] duration-200 ease-calm \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x72ing-offset-background \x61ctive:\x73cale-[\x30.\x398] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x62order \x62order-input bg-transparent text-foreground \x68over:\x62order-foreground h-11 px-6"} href={"https://www.google.com/maps/search/?api=1&query=Cl%C3%ADnica+Aura+S%C3%A3o+Paulo"} rel="noopener noreferrer" target="_blank">Ver avaliações no Google</a>
          </div>
        </div>
        <div className="mt-10 grid gap-4 md:mt-14 lg:grid-cols-12 lg:gap-5">
          <article className={"reveal flex flex-col justify-between gap-10 rounded-[20px] \x62order \x62order-border bg-background p-7 text-foreground sm:p-10 lg:col-span-7"}>
            <div className="flex flex-col gap-7">
              <div className="flex items-center justify-between gap-4">
                <span className="flex items-center gap-0.5 text-rating" aria-hidden="true">
                  <svg className={"size-4 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                  <svg className={"size-4 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                  <svg className={"size-4 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                  <svg className={"size-4 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                  <svg className={"size-4 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                </span>
                <span className="type-eyebrow text-right text-muted-foreground">Avaliação odontológica</span>
              </div>
              <blockquote className={"\x74ext-[\x63lamp(\x31.\x30625rem,\x30.\x395rem+\x30.\x35vw,\x31.\x33125rem)] leading-[1.6] font-light text-pretty"}>“Na avaliação odontológica, o cuidado começa com a escuta e o exame clínico. O planejamento do sorriso considera dentes, gengivas e mordida antes de indicar clareamento ou lentes.”</blockquote>
            </div>
            <footer className={"grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 \x62order-t \x62order-border pt-5"}>
              <span className={"flex size-11 shrink-0 items-center justify-center rounded-full \x62g-primary text-base font-medium text-primary-foreground"} aria-hidden="true">C</span>
              <div className="flex min-w-0 flex-col gap-0.5">
                <span className="type-title text-foreground">Relato ilustrativo</span>
                <span className="type-small text-muted-foreground">Planejamento do sorriso</span>
              </div>
              <svg className="size-5 shrink-0" viewBox="0 0 48 48" aria-hidden="true">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
              </svg>
            </footer>
          </article>
          <div className="flex flex-col gap-4 lg:col-span-5 lg:gap-5">
            <article className={"reveal flex flex-1 flex-col justify-between gap-8 rounded-[20px] \x62order \x62order-border bg-background p-7 sm:p-8"} style={{ "--reveal-delay": "120ms" } as CSSProperties}>
              <div className="flex flex-col gap-5">
                <span className="flex items-center gap-0.5 text-rating" aria-hidden="true">
                  <svg className={"size-4 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                  <svg className={"size-4 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                  <svg className={"size-4 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                  <svg className={"size-4 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                  <svg className={"size-4 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                </span>
                <blockquote className="type-body text-foreground">“Após cada procedimento odontológico, as orientações de higiene e os cuidados específicos ajudam a acompanhar a recuperação, com revisões conforme a indicação clínica.”</blockquote>
              </div>
              <footer className={"grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 \x62order-t \x62order-border pt-5"}>
                <span className={"flex size-11 shrink-0 items-center justify-center rounded-full \x62g-primary text-base font-medium text-primary-foreground"} aria-hidden="true">M</span>
                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="type-title text-foreground">Relato ilustrativo</span>
                  <span className="type-small text-muted-foreground">Reabilitação Oral</span>
                </div>
                <svg className="size-5 shrink-0" viewBox="0 0 48 48" aria-hidden="true">
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                </svg>
              </footer>
            </article>
            <article className={"reveal flex flex-1 flex-col justify-between gap-8 rounded-[20px] \x62order \x62order-border bg-background p-7 sm:p-8"} style={{ "--reveal-delay": "240ms" } as CSSProperties}>
              <div className="flex flex-col gap-5">
                <span className="flex items-center gap-0.5 text-rating" aria-hidden="true">
                  <svg className={"size-4 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                  <svg className={"size-4 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                  <svg className={"size-4 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                  <svg className={"size-4 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                  <svg className={"size-4 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                </span>
                <blockquote className="type-body text-foreground">“Consultas com hora marcada e explicações claras tornam o cuidado preventivo mais tranquilo, da avaliação ao acompanhamento da saúde bucal.”</blockquote>
              </div>
              <footer className={"grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 \x62order-t \x62order-border pt-5"}>
                <span className={"flex size-11 shrink-0 items-center justify-center rounded-full \x62g-primary text-base font-medium text-primary-foreground"} aria-hidden="true">B</span>
                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="type-title text-foreground">Relato ilustrativo</span>
                  <span className="type-small text-muted-foreground">Clareamento Dental</span>
                </div>
                <svg className="size-5 shrink-0" viewBox="0 0 48 48" aria-hidden="true">
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                </svg>
              </footer>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

const FAQ_ITEMS = [
  ["Como funciona a avaliação odontológica?", "Ouvimos seus objetivos e avaliamos dentes, gengivas e mordida. Exames complementares podem ser solicitados para definir um plano de cuidado individual, com explicações sobre indicações e alternativas."],
  ["Como posso agendar minha consulta?", "Use o botão Agendar avaliação, informe seus dados e escolha o tratamento de interesse. O atendimento continua pelo WhatsApp da clínica para confirmar a disponibilidade e o horário."],
  ["Quais são os horários de atendimento?", "Atendemos de segunda a sexta-feira, das 9h às 19h, e aos sábados, das 9h às 13h, com hora marcada. Confirme a disponibilidade pelo canal de atendimento."],
  ["Como são definidos o plano de tratamento e os valores?", "O plano depende da avaliação odontológica e dos exames necessários. Etapas, alternativas, prazos e valores são apresentados antes do início do tratamento."],
  ["Clareamento e lentes são indicados para todos?", "Não. A indicação depende da saúde bucal, da estrutura dos dentes e dos seus objetivos. O clareamento pode causar sensibilidade, e lentes podem exigir preparo dental; riscos e alternativas devem ser discutidos na avaliação."],
  ["Como funciona o acompanhamento após o procedimento?", "Você recebe orientações de higiene e cuidados específicos para o tratamento realizado. As revisões são programadas conforme a necessidade clínica, para acompanhar recuperação, função e saúde bucal."],
];

function ImportedSectionPerguntasERespostas() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className="scroll-mt-24 py-16 md:py-24" id="faq">
      <div className="mx-auto grid w-full max-w-[1200px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="reveal flex flex-col items-start gap-8 lg:sticky lg:top-10 lg:col-span-5 lg:self-start">
          <div className="flex max-w-xl flex-col gap-4">
            <span className="type-eyebrow text-muted-foreground">Dúvidas Frequentes</span>
            <h2 className="type-headline text-foreground">Perguntas e respostas</h2>
            <p className="type-body text-muted-foreground">Reunimos as informações essenciais para você chegar com tranquilidade à sua avaliação.</p>
          </div>
          <BookingButton className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-black/10 bg-white/75 px-7 text-sm font-medium tracking-[0.01em] whitespace-nowrap text-neutral-900 shadow-sm backdrop-blur-md transition-[background-color,color,border-color,transform,box-shadow] duration-200 ease-calm hover:bg-white/90 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98]" type="button">Agendar avaliação</BookingButton>
        </div>
        <div className="reveal border-t border-border lg:col-span-7" style={{ "--reveal-delay": "120ms" } as CSSProperties}>
          {FAQ_ITEMS.map(([question, answer], index) => {
            const open = openFaq === index;
            return (
              <div className="border-b border-border" data-state={open ? "open" : "closed"} key={question}>
                <h3 className="flex" data-state={open ? "open" : "closed"}>
                  <BookingButton
                    className="flex flex-1 cursor-pointer items-center justify-between gap-6 py-6 text-left text-sm font-medium text-foreground transition-all hover:no-underline focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 [&[data-state=open]>svg]:rotate-180 [&>svg]:size-5 [&>svg]:duration-300"
                    type="button"
                    aria-controls={`faq-answer-${index}`}
                    aria-expanded={open}
                    data-state={open ? "open" : "closed"}
                    id={`faq-question-${index}`}
                    onClick={() => setOpenFaq(open ? -1 : index)}
                  >
                    {question}
                    <svg className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                  </BookingButton>
                </h3>
                <div className="overflow-hidden text-sm duration-500 ease-calm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down" data-state={open ? "open" : "closed"} id={`faq-answer-${index}`} role="region" aria-labelledby={`faq-question-${index}`} hidden={!open}>
                  <div className="type-body max-w-2xl pt-0 pr-10 pb-7 text-muted-foreground">{answer}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ImportedSectionOndeEstamos() {
  return (
    <section className={"\x73croll-mt-24 \x62order-t \x62order-border \x62g-card py-16 md:py-24"} id="localizacao">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="reveal flex flex-col gap-8 lg:col-span-5">
          <div className="flex max-w-xl flex-col gap-4">
            <span className="type-eyebrow text-muted-foreground">Localização</span>
            <h2 className="type-headline text-foreground">Onde estamos</h2>
            <p className="type-body text-muted-foreground">Atendimento com hora marcada em um endereço de fácil acesso, no coração de São Paulo.</p>
          </div>
          <dl className="flex flex-col">
            <div className={"grid grid-cols-[auto_minmax(0,1fr)] gap-4 \x62order-t \x62order-border py-5 \x6cast:\x62order-b"}>
              <span className={"mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full \x62order \x62order-border \x62g-card text-foreground"}>
                <svg className="size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              <div className="flex min-w-0 flex-col gap-1.5">
                <dt className="type-eyebrow text-muted-foreground">Endereço</dt>
                <dd className="type-small flex flex-col gap-1 text-foreground">
                  <span>Alameda Lorena, 1304 — Conjunto 82, Cerqueira César, São Paulo — SP, CEP 01424-004</span>
                </dd>
              </div>
            </div>
            <div className={"grid grid-cols-[auto_minmax(0,1fr)] gap-4 \x62order-t \x62order-border py-5 \x6cast:\x62order-b"}>
              <span className={"mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full \x62order \x62order-border \x62g-card text-foreground"}>
                <svg className="size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
              </span>
              <div className="flex min-w-0 flex-col gap-1.5">
                <dt className="type-eyebrow text-muted-foreground">Horários de funcionamento</dt>
                <dd className="type-small flex flex-col gap-1 text-foreground">
                  <span className="flex justify-between gap-4">
                    <span>Segunda a sexta</span>
                    <span className="text-muted-foreground">9h às 19h</span>
                  </span>
                  <span className="flex justify-between gap-4">
                    <span>Sábado</span>
                    <span className="text-muted-foreground">9h às 13h</span>
                  </span>
                  <span className="flex justify-between gap-4">
                    <span>Domingo e feriados</span>
                    <span className="text-muted-foreground">Fechado</span>
                  </span>
                </dd>
              </div>
            </div>
            <div className={"grid grid-cols-[auto_minmax(0,1fr)] gap-4 \x62order-t \x62order-border py-5 \x6cast:\x62order-b"}>
              <span className={"mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full \x62order \x62order-border \x62g-card text-foreground"}>
                <svg className="size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                </svg>
              </span>
              <div className="flex min-w-0 flex-col gap-1.5">
                <dt className="type-eyebrow text-muted-foreground">Telefone e WhatsApp</dt>
                <dd className="type-small flex flex-col gap-1 text-foreground">
                  <a className={"\x75nderline-offset-4 \x68over:\x75nderline \x66ocus-visible:\x75nderline \x66ocus-visible:\x6futline-hidden"} href="tel:+5511999990000">Telefone: (11) 99999-0000</a>
                  <a className={"\x75nderline-offset-4 \x68over:\x75nderline \x66ocus-visible:\x75nderline \x66ocus-visible:\x6futline-hidden"} href="https://wa.me/5511999990000" rel="noopener noreferrer" target="_blank">WhatsApp: (11) 99999-0000</a>
                </dd>
              </div>
            </div>
          </dl>
          <div className={"flex flex-col gap-3 \x73m:\x66lex-row"}>
            <a className={"inline-flex h-12 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 text-sm font-medium tracking-[0.01em] transition-[background-color,color,border-color,transform,box-shadow] duration-200 ease-calm \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x72ing-offset-background \x61ctive:\x73cale-[\x30.\x398] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x62g-primary text-primary-foreground \x68over:\x62g-primary/\x385"} href={"https://www.google.com/maps/dir/?api=1&destination=Alameda%20Lorena%2C%201304%20-%20Conjunto%2082%2C%20Cerqueira%20C%C3%A9sar%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2001424-004"} rel="noopener noreferrer" target="_blank"><svg className="size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polygon points="3 11 22 2 13 21 11 13 3 11" /></svg>Como chegar</a>
            <a className={"inline-flex h-12 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 text-sm font-medium tracking-[0.01em] transition-[background-color,color,border-color,transform,box-shadow] duration-200 ease-calm \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x72ing-offset-2 \x66ocus-visible:\x72ing-offset-background \x61ctive:\x73cale-[\x30.\x398] \x64isabled:\x70ointer-events-none disabled:opacity-50 \x62order \x62order-input bg-transparent text-foreground \x68over:\x62order-foreground"} href={"https://www.google.com/maps/search/?api=1&query=Alameda%20Lorena%2C%201304%20-%20Conjunto%2082%2C%20Cerqueira%20C%C3%A9sar%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2001424-004"} rel="noopener noreferrer" target="_blank">Abrir no Google Maps</a>
          </div>
        </div>
        <div className={"reveal min-h-[360px] overflow-hidden rounded-[20px] \x62order \x62order-border \x62g-muted lg:col-span-7 lg:min-h-[520px]"}>
          <iframe sandbox="allow-scripts allow-same-origin allow-forms allow-presentation allow-popups" className={"block size-full min-h-[360px] \x62order-0 lg:min-h-[520px]"} title="Mapa com a localização da Clínica Aura" src={"https://www.google.com/maps?q=Alameda%20Lorena%2C%201304%20-%20Conjunto%2082%2C%20Cerqueira%20C%C3%A9sar%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2001424-004&z=16&output=embed"} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </div>
      </div>
    </section>
  );
}

function ImportedFooter() {
  return (
    <footer className="px-3 pb-3 sm:px-5 sm:pb-5" id="contato">
      <div className={"mx-auto w-full max-w-[1400px] rounded-[20px] \x62order \x62order-border \x62g-card"}>
        <div className="reveal mx-auto w-full max-w-[1200px] px-5 sm:px-8 py-12 md:py-16">
          <div className="grid gap-10 md:grid-cols-12 md:gap-8">
            <div className="flex flex-col gap-4 md:col-span-5">
              <span className="text-2xl font-light tracking-tight text-foreground">Clínica Aura</span>
              <p className="type-body max-w-xs text-muted-foreground">Naturalidade, escuta e precisão clínica em cada etapa do cuidado com a saúde do seu sorriso.</p>
            </div>
            <nav className="flex flex-col gap-5 md:col-span-3" aria-label="Navegação do rodapé">
              <span className="type-eyebrow text-muted-foreground">Navegação</span>
              <ul className="flex flex-col gap-3">
                <li>
                  <a className="type-small text-muted-foreground transition-colors duration-200 hover:text-foreground" href="#inicio">Início</a>
                </li>
                <li>
                  <a className="type-small text-muted-foreground transition-colors duration-200 hover:text-foreground" href="#procedimentos">Especialidades</a>
                </li>
                <li>
                  <a className="type-small text-muted-foreground transition-colors duration-200 hover:text-foreground" href="#resultados-reais">Resultados reais</a>
                </li>
                <li>
                  <a className="type-small text-muted-foreground transition-colors duration-200 hover:text-foreground" href="#quem-cuida">Quem cuida de você</a>
                </li>
                <li>
                  <a className="type-small text-muted-foreground transition-colors duration-200 hover:text-foreground" href="#conheca">Conheça a clínica</a>
                </li>
                <li>
                  <a className="type-small text-muted-foreground transition-colors duration-200 hover:text-foreground" href="#clinica">Como Funciona</a>
                </li>
                <li>
                  <a className="type-small text-muted-foreground transition-colors duration-200 hover:text-foreground" href="#depoimentos">Depoimentos</a>
                </li>
                <li>
                  <a className="type-small text-muted-foreground transition-colors duration-200 hover:text-foreground" href="#faq">Dúvidas Frequentes</a>
                </li>
                <li>
                  <a className="type-small text-muted-foreground transition-colors duration-200 hover:text-foreground" href="#localizacao">Localização</a>
                </li>
                <li>
                  <BookingButton className="type-small text-muted-foreground transition-colors duration-200 hover:text-foreground cursor-pointer" type="button">Agendar avaliação</BookingButton>
                </li>
              </ul>
            </nav>
            <div className="flex flex-col gap-5 md:col-span-4">
              <span className="type-eyebrow text-muted-foreground">Atendimento e Contato</span>
              <div className="flex flex-col gap-3">
                <p className="type-small text-muted-foreground">Alameda Lorena, 1304 — Conjunto 82, Cerqueira César, São Paulo — SP, CEP 01424-004</p>
                <p className="type-small text-muted-foreground">Segunda a sexta, 9h às 19h · Sábado, 9h às 13h</p>
                <a className="type-small text-muted-foreground transition-colors duration-200 hover:text-foreground" href="tel:+5511999990000">Telefone: (11) 99999-0000</a>
                <a className="type-small text-muted-foreground transition-colors duration-200 hover:text-foreground" href="mailto:contato@clinicaaura.com.br">contato@clinicaaura.com.br</a>
                <a className="type-small text-muted-foreground transition-colors duration-200 hover:text-foreground" href="https://wa.me/5511999990000">WhatsApp: (11) 99999-0000</a>
                <a className="type-small text-muted-foreground transition-colors duration-200 hover:text-foreground" href="https://www.instagram.com/clinicaaura/" rel="noopener noreferrer" target="_blank">Instagram @clinicaaura</a>
              </div>
            </div>
          </div>
          <div className={"mt-12 flex flex-col gap-2 \x62order-t \x62order-border pt-6 \x73m:\x66lex-row \x73m:\x69tems-center \x73m:\x6austify-between"}>
            <span className="text-sm font-medium tracking-tight text-foreground">Clínica Aura</span>
            <span className="text-xs font-normal text-muted-foreground">© 2026 Clínica Aura. Todos os direitos reservados.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}


const DEFAULT_TREATMENT = "Ainda não sei — quero orientação";
const TREATMENTS = [
  DEFAULT_TREATMENT,
  "Lentes de Contato Dental",
  "Clareamento Dental",
  "Ortodontia",
  "Implantes Dentários",
  "Reabilitação Oral",
  "Odontologia Preventiva",
];

type BookingContextValue = { openBooking: (treatment?: string) => void };
const BookingContext = createContext<BookingContextValue | null>(null);

function BookingProvider({ children }: { children: ReactNode }) {
  const [booking, setBooking] = useState<{ open: boolean; treatment: string }>({
    open: false,
    treatment: DEFAULT_TREATMENT,
  });
  const openerRef = useRef<HTMLElement | null>(null);

  const openBooking = (treatment?: string) => {
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setBooking({ open: true, treatment: treatment || DEFAULT_TREATMENT });
  };
  const closeBooking = () => {
    setBooking((current) => ({ ...current, open: false }));
    requestAnimationFrame(() => openerRef.current?.focus());
  };

  return (
    <BookingContext.Provider value={{ openBooking }}>
      {children}
      {booking.open && <BookingDialog initialTreatment={booking.treatment} onClose={closeBooking} />}
    </BookingContext.Provider>
  );
}

function BookingButton({ children, onClick, ref, ...props }: ComponentPropsWithRef<"button">) {
  const context = useContext(BookingContext);
  const label = props["aria-label"];
  const treatment = typeof label === "string" && label.startsWith("Agendar avaliação para ")
    ? label.replace("Agendar avaliação para ", "")
    : undefined;
  const isBooking = children === "Agendar avaliação" || label === "Agendar avaliação" || Boolean(treatment);

  return (
    <button
      ref={ref}
      {...props}
      onClick={(event) => {
        onClick?.(event);
        if (isBooking && !event.defaultPrevented) context?.openBooking(treatment);
      }}
    >
      {children}
    </button>
  );
}

function BookingDialog({ initialTreatment, onClose }: { initialTreatment: string; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [treatment, setTreatment] = useState(initialTreatment);
  const [period, setPeriod] = useState("Manhã");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    nameRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
        ),
      );
      const first = focusable[0];
      const last = focusable.at(-1);
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: { name?: string; phone?: string } = {};
    if (name.trim().length < 2) nextErrors.name = "Informe seu nome.";
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 11) nextErrors.phone = "Informe um telefone com DDD.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const message = [
      "Olá, Clínica Aura! Gostaria de agendar uma avaliação.",
      `Nome: ${name.trim()}`,
      `WhatsApp: ${phone.trim()}`,
      `Tratamento de interesse: ${treatment}`,
      `Período preferido: ${period}`,
      notes.trim() ? `Observações: ${notes.trim()}` : "",
    ].filter(Boolean).join("\n");
    window.open(`https://wa.me/5511999990000?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  const inputClass = "h-12 w-full rounded-xl border border-input bg-card px-4 text-[0.9375rem] font-normal text-foreground transition-colors duration-150 placeholder:text-muted-foreground/70 focus:border-foreground focus:outline-hidden focus-visible:ring-2 focus-visible:ring-ring/15 aria-invalid:border-destructive";
  const periodClass = (active: boolean) => `h-10 cursor-pointer rounded-full border px-5 text-sm font-medium transition-colors duration-200 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${active ? "border-primary bg-primary text-primary-foreground" : "border-input text-muted-foreground hover:border-foreground hover:text-foreground"}`;

  return (
    <>
      <div className="fixed inset-0 z-50 bg-black/80 animate-in fade-in-0" aria-hidden="true" onClick={onClose} />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
        aria-describedby="booking-description"
        className="fixed left-[50%] top-[50%] z-50 grid max-h-[92dvh] w-[calc(100%-2rem)] max-w-lg translate-x-[-50%] translate-y-[-50%] gap-0 overflow-y-auto rounded-[20px] border border-border bg-card p-6 shadow-lg animate-in fade-in-0 zoom-in-95 duration-200 sm:p-9"
        tabIndex={-1}
      >
        <div className="flex flex-col gap-2 space-y-0 pr-8 text-left sm:text-left">
          <span className="type-eyebrow text-muted-foreground">Avaliação individualizada</span>
          <h2 id="booking-title" className="text-2xl font-light tracking-tight sm:text-[1.75rem]">Agendar avaliação</h2>
          <p id="booking-description" className="type-small text-sm text-muted-foreground">Preencha seus dados e continue pelo WhatsApp da clínica para confirmar o horário.</p>
        </div>
        <form noValidate className="mt-7 flex flex-col gap-5" onSubmit={submit}>
          <div className="flex flex-col gap-2">
            <label htmlFor="booking-name" className="type-eyebrow text-muted-foreground">Nome</label>
            <input
              ref={nameRef}
              id="booking-name"
              name="name"
              autoComplete="name"
              maxLength={100}
              placeholder="Como podemos chamar você?"
              className={inputClass}
              value={name}
              onChange={(event) => setName(event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "booking-name-error" : undefined}
            />
            {errors.name && <p id="booking-name-error" className="text-sm text-destructive">{errors.name}</p>}
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="booking-phone" className="type-eyebrow text-muted-foreground">WhatsApp</label>
            <input
              id="booking-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              maxLength={20}
              placeholder="(11) 90000-0000"
              className={inputClass}
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "booking-phone-error" : undefined}
            />
            {errors.phone && <p id="booking-phone-error" className="text-sm text-destructive">{errors.phone}</p>}
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="booking-treatment" className="type-eyebrow text-muted-foreground">Tratamento de interesse</label>
            <select id="booking-treatment" className={`${inputClass} cursor-pointer appearance-none pr-10`} value={treatment} onChange={(event) => setTreatment(event.target.value)}>
              {TREATMENTS.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </div>
          <fieldset className="flex flex-col gap-2">
            <legend className="type-eyebrow mb-2 text-muted-foreground">Período preferido</legend>
            <div className="flex flex-wrap gap-2">
              {["Manhã", "Tarde", "Sábado"].map((item) => (
                <button key={item} type="button" aria-pressed={period === item} className={periodClass(period === item)} onClick={() => setPeriod(item)}>{item}</button>
              ))}
            </div>
          </fieldset>
          <div className="flex flex-col gap-2">
            <label htmlFor="booking-notes" className="type-eyebrow text-muted-foreground">Observações (opcional)</label>
            <textarea
              id="booking-notes"
              name="notes"
              rows={3}
              maxLength={500}
              placeholder="Conte brevemente o que você gostaria de cuidar."
              className={`${inputClass} h-auto resize-none py-3 leading-relaxed`}
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
            />
          </div>
          <button type="submit" className="mt-1 inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-medium tracking-[0.01em] whitespace-nowrap text-primary-foreground transition-colors duration-200 hover:bg-primary/85 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Continuar no WhatsApp</button>
        </form>
        <button type="button" onClick={onClose} className="absolute top-4 right-4 cursor-pointer rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-hidden focus:ring-2 focus:ring-ring focus:ring-offset-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
          <span className="sr-only">Fechar</span>
        </button>
      </div>
    </>
  );
}

function ClinicLightbox({ index, onChange, onClose }: { index: number; onChange: (index: number) => void; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const photo = CLINIC_PHOTOS[index] || CLINIC_PHOTOS[0]!;
  const previous = () => onChange((index - 1 + CLINIC_PHOTOS.length) % CLINIC_PHOTOS.length);
  const next = () => onChange((index + 1) % CLINIC_PHOTOS.length);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") previous();
      if (event.key === "ArrowRight") next();
      if (event.key === "Tab") {
        const controls = Array.from(document.querySelectorAll<HTMLElement>('[role="dialog"] button'));
        const first = controls[0];
        const last = controls.at(-1);
        if (!first || !last) return;
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  });

  return (
    <>
      <div className="fixed inset-0 z-50 animate-in bg-primary/90 backdrop-blur-sm fade-in-0" aria-hidden="true" />
    <div role="dialog" aria-modal="true" aria-labelledby="clinic-lightbox-title" className="fixed inset-0 z-50 flex animate-in fade-in-0 flex-col text-primary-foreground outline-hidden" tabIndex={-1}>
      <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <span data-testid="lightbox-counter" className="text-sm font-medium tracking-[0.08em]">{String(index + 1).padStart(2, "0")} / {String(CLINIC_PHOTOS.length).padStart(2, "0")}</span>
        <button ref={closeRef} type="button" aria-label="Fechar" onClick={onClose} className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-primary-foreground/30 transition-colors duration-200 hover:bg-primary-foreground/10 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary-foreground">
          <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
        </button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
        <img key={photo.src} src={photo.src} alt={photo.alt} width="1600" height="1200" className="max-h-full w-auto max-w-full animate-in rounded-[14px] object-contain fade-in-0 duration-300" />
        <button type="button" aria-label="Foto anterior" onClick={previous} className="absolute top-1/2 left-3 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-card text-foreground shadow-sm transition-colors duration-200 hover:bg-card/85 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary-foreground sm:left-5">
          <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
        </button>
        <button type="button" aria-label="Próxima foto" onClick={next} className="absolute top-1/2 right-3 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-card text-foreground shadow-sm transition-colors duration-200 hover:bg-card/85 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary-foreground sm:right-5">
          <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
        </button>
      </div>
      <h2 id="clinic-lightbox-title" className="px-5 py-5 text-center text-base font-normal sm:px-8">{photo.name}</h2>
    </div>
    </>
  );
}

/**
 * Scroll reveal — padrão aprovado (link na bio): fade + blur + subida suave,
 * uma vez por elemento. Sem JS, sem IntersectionObserver ou com
 * prefers-reduced-motion, nada é escondido: o conteúdo fica visível.
 * Elementos já na tela ao carregar não são escondidos (sem flash).
 * Estilos em src/styles/site.css (.reveal / .reveal-mask / .reveal-group).
 */
function useScrollReveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const selector = ".reveal, .reveal-mask, .reveal-group";
    const timers = new Set<number>();
    const show = (element: Element) => {
      element.setAttribute("data-reveal", "in");
      const cleanup = () => element.removeAttribute("data-reveal");
      if (element.classList.contains("reveal-group")) {
        const timer = window.setTimeout(() => { timers.delete(timer); cleanup(); }, 2600);
        timers.add(timer);
        return;
      }
      const onEnd = (event: Event) => {
        if (event.target !== element) return;
        element.removeEventListener("animationend", onEnd);
        cleanup();
      };
      element.addEventListener("animationend", onEnd);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          show(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    const seen = new WeakSet<Element>();
    const register = (element: Element) => {
      if (seen.has(element)) return;
      seen.add(element);
      if (element.classList.contains("reveal-mask") && element.closest(".reveal-group")) return;
      if (element.getBoundingClientRect().top < window.innerHeight) return;
      element.setAttribute("data-reveal", "hidden");
      observer.observe(element);
    };
    const scan = (root: Element) => {
      if (root.matches(selector)) register(root);
      root.querySelectorAll(selector).forEach(register);
    };
    scan(document.body);
    const mutations = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => { if (node instanceof Element) scan(node); });
      }
    });
    mutations.observe(document.body, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      mutations.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
      document.querySelectorAll("[data-reveal]").forEach((el) => el.removeAttribute("data-reveal"));
    };
  }, []);
}

function useImportedLayout() {
  useEffect(() => {
    const scrollingAreas = Array.from(document.querySelectorAll<HTMLElement>("[data-site-import-scroll-root]"));
    const scrollTop = () =>
      scrollingAreas.find(
        (node) =>
          node.clientHeight > 0 &&
          node.scrollHeight > node.clientHeight &&
          /^(auto|scroll)$/.test(getComputedStyle(node).overflowY),
      )?.scrollTop ?? window.scrollY;
    const scrollHeaders = Array.from(document.querySelectorAll<HTMLElement>("[data-site-import-scroll-header]"))
      .slice(0, 128)
      .flatMap((node) => {
        try {
          const states = JSON.parse(node.dataset["siteImportScrollHeader"] || "{}");
          if (!states || typeof states !== "object") return [];
          for (const key of ["desktop", "mobile"]) {
            const state = states[key];
            if (
              !state ||
              !Array.isArray(state.added) ||
              !Array.isArray(state.removed) ||
              state.added.length + state.removed.length > 32
            )
              delete states[key];
          }
          return [
            {
              node,
              states,
              original: new Set(node.classList),
              originalFill: node.getAttribute("fill"),
              transform: node.style.getPropertyValue("transform"),
              priority: node.style.getPropertyPriority("transform"),
            },
          ];
        } catch {
          return [];
        }
      });
    function syncScrollHeaders(reset = false) {
      for (const { node, states, original, originalFill, transform, priority } of scrollHeaders) {
        if (!reset && node.getAttribute("data-import-menu-open") === "true") continue;
        const state = states[innerWidth < 768 ? "mobile" : "desktop"];
        if ([states.desktop, states.mobile].some((entry) => entry && Object.hasOwn(entry, "fill"))) {
          if (originalFill === null) node.removeAttribute("fill");
          else node.setAttribute("fill", originalFill);
        }
        if (states.desktop?.transform || states.mobile?.transform) {
          if (transform) node.style.setProperty("transform", transform, priority);
          else node.style.removeProperty("transform");
        }
        for (const value of [states.desktop, states.mobile].filter(Boolean) as {
          added: string[];
          removed: string[];
        }[]) {
          for (const token of [...(value.added || []), ...(value.removed || [])]) {
            if (typeof token !== "string" || !token || /\s/.test(token)) continue;
            node.classList.toggle(token, original.has(token));
          }
        }
        if (reset || !state || !Number.isFinite(state.threshold) || scrollTop() < state.threshold) continue;
        let until = state.until;
        if (
          typeof state.untilAnchor === "string" &&
          /^\d$/.test(state.untilAnchor) &&
          Number.isFinite(state.untilProgress) &&
          Math.abs(state.untilProgress) <= 2
        ) {
          const anchor = document.querySelector<HTMLElement>(
            '[data-site-import-header-end="' + state.untilAnchor + '"]',
          );
          if (anchor) until = anchor.getBoundingClientRect().top + scrollTop() + innerHeight * state.untilProgress;
        }
        if (Number.isFinite(until) && scrollTop() >= until) continue;
        if (state.fill === null) node.removeAttribute("fill");
        else if (typeof state.fill === "string" && state.fill.length <= 256 && !/url\(/i.test(state.fill))
          node.setAttribute("fill", state.fill);
        if (
          typeof state.transform === "string" &&
          state.transform.length <= 128 &&
          CSS.supports("transform", state.transform)
        )
          node.style.setProperty("transform", state.transform, "important");
        for (const token of state.added || [])
          if (typeof token === "string" && token && !/\s/.test(token)) node.classList.add(token);
        for (const token of state.removed || [])
          if (typeof token === "string" && token && !/\s/.test(token)) node.classList.remove(token);
      }
    }
    const handleScroll = () => {
      syncScrollHeaders();
    };
    function resizeSummaries() {
      syncScrollHeaders();
    }
    const loopingVideos = Array.from(
      document.querySelectorAll<HTMLVideoElement>("video[loop]:not([autoplay]):not([controls])"),
    )
      .filter((video) => video.muted && !video.hasAttribute("data-manual-playback") && !video.closest("[data-site-import-carousel-store]"))
      .slice(0, 32);
    const videoObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement;
        if (entry.isIntersecting) void video.play().catch(() => {});
        else video.pause();
      }
    });
    loopingVideos.forEach((video) => videoObserver.observe(video));
    document.addEventListener("load", handleScroll, true);
    resizeSummaries();
    const parallaxFrame = requestAnimationFrame(handleScroll);
    window.addEventListener("resize", resizeSummaries);
    document.addEventListener("scroll", handleScroll, { passive: true, capture: true });
    return () => {
      videoObserver.disconnect();
      loopingVideos.forEach((video) => video.pause());
      cancelAnimationFrame(parallaxFrame);
      syncScrollHeaders(true);
      document.removeEventListener("load", handleScroll, true);
      window.removeEventListener("resize", resizeSummaries);
      document.removeEventListener("scroll", handleScroll, true);
    };
  }, []);
}
