import { Star } from 'lucide-react';

export default function StarRating({ rating = 5, count, size = 14, theme = 'dark' }) {
  const isLight = theme === 'light';
  return (
    <div className="inline-flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={size}
            className={
              star <= Math.round(rating)
                ? 'fill-[#FF7F50] text-[#FF7F50]'
                : isLight
                ? 'fill-transparent text-[#CFC5B0]'
                : 'fill-transparent text-[#4B6B5A]'
            }
          />
        ))}
      </div>
      <span className={`text-xs font-semibold ${isLight ? 'text-[#2D493B]' : 'text-[#F3EADB]'}`}>
        {rating.toFixed(1)}
      </span>
      {typeof count === 'number' && (
        <span className={`text-xs ${isLight ? 'text-[#5A6B61]' : 'text-[#CFC4B2]'}`}>({count})</span>
      )}
    </div>
  );
}
