import { IMAGES } from '../constants/images';

/** BawoSocial horizontal lockup from brand kit v2 (dark surfaces). */
const Logo = () => {
  return (
    <div className="relative inline-flex items-center">
      <img
        src={IMAGES.assets.lockup}
        srcSet={`${IMAGES.assets.lockup} 600w, ${IMAGES.assets.lockup2x} 1200w`}
        sizes="220px"
        alt="BawoSocial"
        className="h-10 sm:h-12 w-auto object-contain"
        width={600}
        height={200}
        decoding="async"
      />
    </div>
  );
};

export default Logo;
