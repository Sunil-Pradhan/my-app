// Import nextjs components
import Link from 'next/link'
import Image from 'next/image'

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 bg-black z-50">
      <div className="w-full px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/">
          <Image
            src="/connect-logo.svg"
            alt="CONECT"
            width={100}
            height={32}
            className="h-6 w-auto"
          />
        </Link>
      </div>
    </header>
  )
}
