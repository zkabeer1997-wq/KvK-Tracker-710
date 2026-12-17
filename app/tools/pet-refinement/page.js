export const dynamic = 'force-dynamic';
import { loadToolConfiguration } from '../../../lib/toolSettings';
import Link from 'next/link';
import PetRefinementCalculator from '../PetRefinementCalculator';

export const metadata = { title: 'Pet Refinement: Common Marks Calculator · K710' };

export default async function PetRefinementPage({ searchParams: searchParamsPromise }) {
  const configuration = await loadToolConfiguration('pet-refinement');
  const searchParams = await searchParamsPromise;
  const memberId = typeof searchParams?.member_id === 'string' ? searchParams.member_id : '';
  return <main className="armory pet-refine-page"><div className="armory-atmos" aria-hidden="true"/><span className="armory-rack-l" aria-hidden="true"/><span className="armory-rack-r" aria-hidden="true"/><div className="armory-inner pet-refine-inner"><div className="pet-refine-nav"><Link href={`/tools?category=Pets${memberId ? `&member_id=${encodeURIComponent(memberId)}` : ''}`}>← Pets tools</Link><span className="k-mark">Pet Refinement</span></div><header className="armory-head pet-refine-head"><h1 className="k-display armory-title">Pet Refinement: Common Marks Calculator</h1><p className="k-narrative armory-lede">Choose your pet, its current band and percentage, and a goal. See how many Common Refinement Marks it takes to get there, band by band.</p></header><PetRefinementCalculator configuration={configuration}/></div><style>{`.pet-refine-page{color:var(--parchment)}.pet-refine-inner{width:min(1380px,100%);padding-top:clamp(76px,9vh,108px)}.pet-refine-nav{display:flex;align-items:center;justify-content:space-between;gap:18px;margin-bottom:24px;padding-bottom:15px;border-bottom:1px solid var(--edge)}.pet-refine-nav a{color:var(--brass);font-family:var(--font-body);font-size:12px;letter-spacing:.05em;text-decoration:none}.pet-refine-nav a:hover{color:var(--gold-hot)}.pet-refine-head{margin-bottom:24px}.pet-refine-head .armory-lede{max-width:720px}@media(max-width:620px){.pet-refine-nav{align-items:flex-start;flex-direction:column}.pet-refine-inner{padding-top:70px}}`}</style></main>;
}
