# Verifica iscrizione Albo Gestori Ambientali per il tuo elenco fornitori

> **Workflow Albo storico.** Mantieni inattivo questo modello per la build 1.3.1. Per una verifica societaria consulta la [guida Albo](../../../field-guides/albo-gestori-ambientali.md).

L’ufficio ambiente collega un elenco aziendale di trasportatori e operatori, indicando il codice fiscale societario di undici cifre e la ragione sociale. Imposta la regione di verifica o scegli ALL per la ricerca prevista dall’Actor. La ricerca avviene per identificativo fiscale esatto, con un risultato massimo.

Il rapporto riporta l’iscrizione riscontrata, la regione e l’eventuale presenza di categorie sospese. Una ricerca completa e senza risultati indica una posizione da riesaminare. Una ricerca incompleta o limitata dal budget lascia la prenotazione aperta, senza presentare l’impresa come assente. Il responsabile verifica categorie e documenti ufficiali prima di adottare una decisione.

Il modello Free limita l’elenco a una società. Per gli elenchi professionali regola cadenza e dimensione del lotto. Il listino verificato prevede 0,005 USD per record e 0,00005 USD per avvio con la memoria impostata.

[Workflow da importare](../workflows/albo.json) · [Configurazione e recupero](../CONFIGURAZIONE.md) · [Actor su Apify](https://apify.com/beyondforge/albo-gestori-ambientali) · [Struttura CSV di esempio](../examples/albo-societa.csv).

I dati di esempio sono inventati. Sostituiscili con identificativi societari autorizzati prima di attivare il monitoraggio.

Quando l’Actor raggiunge il massimo di un risultato, il rapporto accetta il riscontro soltanto con identificativo fiscale esatto, candidato unico, riga restituita e addebitata, scrittura confermata e limite economico rispettato. Un risultato parziale o incerto resta da verificare.
