-- RihaFlow · تصحيح تصنيف عطور Framboisa: musky الناقص
-- يُشغَّل في SQL Editor. آمن إذا أُعيد تشغيله: كل سطر يتغيّر فقط إذا كان تصنيفه الحالي هو المتوقَّع.
--
-- الاصطلاح (من الكتالوگ نفسه، موثَّق في claude/classification.md):
--   musky = المسك حاضر فعلاً كنوتة والتركيبة خفيفة أو متوسطة.  heavy = كثافة، ماشي نوتة.
-- هنا المسك هو أول نوتة في القاعدة (أو ambrette في المقدمة)، والتصنيف الذي يُحذف هو الأضعف سنداً.
-- Brûlée و Taureau De Combat يبقيان heavy: تركيبتهما كثيفة، و heavy يغلب musky.

begin;

with correction(nom, avant, apres) as (values
  -- aquatic خاطئ أصلاً: ماكاين حتى نوتة بحرية. المسك أول نوتة في القاعدة.
  ('Ana Abiyedh Coral',  'aquatic,fruity,sweet', 'fruity,sweet,musky'),
  -- ambrette في المقدمة (وهي مسك) + musk في القاعدة
  ('Grecia',             'sweet,floral,clean',   'sweet,floral,musky'),
  -- القاعدة نوتتان فقط: marshmallow و musk
  ('Marshmallow Blush',  'sweet,fruity,clean',   'sweet,fruity,musky'),
  ('Mousuf Daisy',       'floral,sweet,clean',   'floral,sweet,musky'),
  ('Petra Viola',        'sweet,fruity,clean',   'sweet,fruity,musky'),
  -- musk أولاً ثم ambergris و cashmeran؛ citrus كان سنده نوتة واحدة
  ('Rose Noir',          'clean,floral,citrus',  'clean,floral,musky')
)
update perfumes p
set character = c.apres
from correction c
where p.name = c.nom
  and p.character = c.avant                     -- لا يلمس شيئاً إذا تغيّرت البيانات منذ القراءة
  and exists (select 1 from offers o where o.store_id = 'framboisa' and o.perfume_id = p.perfume_id);

-- تحقّق: 6 أسطر بالضبط، وإلا توقّف
do $$
declare n int;
begin
  select count(*) into n from offers o join perfumes p on p.perfume_id = o.perfume_id
  where o.store_id = 'framboisa' and 'musky' = any(string_to_array(p.character, ','));
  if n <> 6 then
    raise exception 'توقّف: عدد عطور musky عند Framboisa = % بدل 6. راجع قبل commit.', n;
  end if;
end $$;

commit;

-- النتيجة
select p.name, p.character
from offers o join perfumes p on p.perfume_id = o.perfume_id
where o.store_id = 'framboisa'
order by ('musky' = any(string_to_array(p.character, ','))) desc, p.name;
