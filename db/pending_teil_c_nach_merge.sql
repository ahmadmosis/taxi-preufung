-- ---------- Teil C: erst NACH dem Frontend-Merge ausführen ----------
-- get_bundle liefert keinen JavaScript-Quelltext mehr ('cases' = null) und zählt nur Bundle-Abrufe.
-- Der gespeicherte Datensatz private.content (key='cases') bleibt unverändert erhalten.
do $$ declare def text; begin
  def := pg_get_functiondef('public.get_bundle(text)'::regprocedure);
  def := replace(def, '''cases'', case when sub then (select c.data->''src'' from private.content c where c.key = ''cases'') else null end', '''cases'', null');
  def := replace(def, 'where user_id = uid and at > now() - interval ''1 hour''', 'where user_id = uid and kind = ''bundle'' and at > now() - interval ''1 hour''');
  execute def;
end $$;
-- Kontrolle: beide Zeilen müssen true liefern
select pg_get_functiondef('public.get_bundle(text)'::regprocedure) like '%''cases'', null%' as kein_code_mehr,
       pg_get_functiondef('public.get_bundle(text)'::regprocedure) like '%kind = ''bundle''%' as zaehlt_nur_bundle;
