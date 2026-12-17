-- RihaFlow · ce que vend le magasin: tout le monde, hommes seulement, femmes seulement.
-- A coller dans SQL Editor → Run (apres 030). Peut etre relance sans risque.
--
-- Hors 'all', la question «pour qui ?» disparait du quiz: tout le rayon est deja pour la meme
-- personne, et la reponse devient celle du magasin, donc le filtre et le classement ne changent pas.
-- Un magasin «hommes» garde ses parfums unisexes: le filtre a toujours lu men = men + unisex.

alter table public.stores add column if not exists sells text not null default 'all';

alter table public.stores drop constraint if exists stores_sells_ok;
alter table public.stores add constraint stores_sells_ok check (sells in ('all', 'men', 'women')) not valid;

comment on column public.stores.sells is 'rayon du magasin: all | men | women — decide si le quiz pose la question du genre';

-- le marchand le choisit lui-meme, comme sa langue et sa couleur
grant update (sells) on public.stores to authenticated;

-- controle
select id, name, sells from public.stores order by id;
