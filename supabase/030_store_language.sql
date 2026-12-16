-- RihaFlow · la langue que les clients du magasin rencontrent: arabe ou francais.
-- A coller dans SQL Editor → Run (apres 010). Peut etre relance sans risque.
--
-- Elle ne touche que ce que voit le CLIENT du marchand: la page avant le quiz, le quiz, et le
-- message WhatsApp. L'espace du marchand reste en arabe. Le visiteur garde son bouton de langue:
-- la boutique choisit par quoi on commence, pas ce que le visiteur a le droit de lire.

alter table public.stores add column if not exists lang text not null default 'ar';

alter table public.stores drop constraint if exists stores_lang_ok;
alter table public.stores add constraint stores_lang_ok check (lang in ('ar', 'fr')) not valid;

comment on column public.stores.lang is 'langue des pages vues par les clients du magasin: ar | fr';

-- le marchand la choisit lui-meme, comme son nom et sa couleur
grant update (lang) on public.stores to authenticated;

-- controle
select id, name, lang from public.stores order by id;
