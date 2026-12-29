const steps = [
  { title: 'Fill your bag', text: 'Add wraps and platters. Your total stays in view.' },
  { title: 'Send it on WhatsApp', text: 'Your whole order is written out for you. Just press send.' },
  { title: 'We confirm with you', text: 'We reply in the chat to settle the time, place and payment.' },
]

export default function HowToOrder() {
  return (
    <section className="bg-white py-14 md:py-20">
      <div className="wrap">
        <h2 className="heading">How to order</h2>
        <ol className="mt-8 grid gap-7 md:grid-cols-3 md:gap-8">
          {steps.map(({ title, text }, i) => (
            <li key={title}>
              <span className="sign-arrow inline-block w-24 bg-turmeric py-2 pl-4 text-2xl font-black leading-none md:w-full">
                <span className="relative top-0.5">{i + 1}</span>
              </span>
              <h3 className="mt-3 text-2xl font-extrabold tracking-tight">{title}</h3>
              <p className="mt-1 max-w-[36ch] text-lg leading-snug text-char/80">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
