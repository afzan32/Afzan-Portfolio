import { profile } from '../data/profile';

export function Footer() {
  return (
    <footer className='border-t border-border py-6 text-sm text-muted'>
      <div className='mx-auto flex w-full max-w-6xl flex-wrap justify-between gap-3 px-5 sm:px-10'>
        <span>&copy; 2026 {profile.name}</span>
        <a href='#top' className='font-mono hover:text-accent'>Back to top</a>
      </div>
    </footer>
  );
}
