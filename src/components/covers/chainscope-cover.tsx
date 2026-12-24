import Image from 'next/image';
import graphImage from '@/assets/projects/chainscope.webp';
import { CoverFrame } from './cover-frame';

export function ChainScopeCover() {
  return (
    <CoverFrame className="aspect-4/3 bg-linear-150 from-[#9db7c1] to-[#5f7f92]">
      <Image
        src={graphImage}
        alt=""
        preload
        placeholder="blur"
        sizes="(min-width: 64rem) 60rem, 150vw"
        className="absolute top-[13%] left-[9%] h-[87%] w-auto max-w-none rounded-tl-[0.6em]"
      />
    </CoverFrame>
  );
}
