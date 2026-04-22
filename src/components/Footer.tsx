import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-brand-secondary text-white py-20 px-6">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center text-white font-bold">
              P
            </div>
            <span className="font-display text-xl font-bold tracking-tight">
              PortoSkill
            </span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
            Platform simulasi project untuk mengasah skill dan pengalaman kerja nyata. Bangun portofolio impianmu bersama kami.
          </p>
        </div>

        <div>
          <h4 className="font-bold mb-6">Tentang Kami</h4>
          <ul className="space-y-4 text-slate-400 text-sm">
            <li><Link to="/about" className="hover:text-brand-accent transition-colors">PortoSkill</Link></li>
            <li><Link to="/about" className="hover:text-brand-accent transition-colors">Visi & Misi</Link></li>
            <li><Link to="/about" className="hover:text-brand-accent transition-colors">Tim Pengembang</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6">Platform</h4>
          <ul className="space-y-4 text-slate-400 text-sm">
            <li><Link to="/test" className="hover:text-brand-accent transition-colors">Skill Test</Link></li>
            <li><Link to="#explore" className="hover:text-brand-accent transition-colors">Browse Projects</Link></li>
            <li><Link to="/portfolio" className="hover:text-brand-accent transition-colors">Portfolio Builder</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6">Support</h4>
          <ul className="space-y-4 text-slate-400 text-sm">
            <li><Link to="#" className="hover:text-brand-accent transition-colors">FAQ</Link></li>
            <li><Link to="#" className="hover:text-brand-accent transition-colors">Contact Us</Link></li>
            <li><Link to="#" className="hover:text-brand-accent transition-colors">Guide</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6">Follow Us</h4>
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-primary transition-colors cursor-pointer">
              <span className="sr-only">Instagram</span>
              IG
            </div>
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-primary transition-colors cursor-pointer">
              LI
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto mt-20 pt-8 border-t border-white/10 text-center text-slate-500 text-xs">
        © {new Date().getFullYear()} PortoSkill. All rights reserved.
      </div>
    </footer>
  );
}
