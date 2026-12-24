# Verifica iscrizione RUI delle società di intermediazione assicurativa

> **Workflow RUI sospeso.** Mantieni inattivo il modello storico descritto qui sotto. Per le verifiche societarie consulta la [guida aggiornata alla build 0.4.3](../../../field-guides/rui-ivass/guida-italiana.md).

Il responsabile della rete mantiene un elenco autorizzato di società già identificate. Per ciascuna indica ragione sociale, tipo societa e numero RUI. Inserisci esclusivamente società confermate nella fonte. Il controllo usa il numero univoco. Le forme societarie riconosciute dal modello comprendono SRL, SPA, SAS, SNC e cooperative. Le forme ulteriori richiedono una verifica prima dell’inserimento.

Un riscontro operativo richiede una sola corrispondenza societaria, lo stesso numero e la stessa denominazione normalizzata. Per esiti ambigui o personali il rapporto chiede un controllo umano. Non contiene il nominativo trovato né i dettagli dei possibili omonimi. La data si riferisce allo snapshot IVASS. Il rapporto è un supporto al controllo documentale e non sostituisce una certificazione ufficiale.

Il profilo Free del modello accetta un solo soggetto. La verifica usa il percorso societario della precedente build 0.3.1. Il listino prevede 0,03 USD per l’avvio con 1 GB e 0,001 USD per il risultato della verifica. Il cap preconfigurato è 0,04 USD. [Fonte IVASS](https://www.ivass.it/consumatori/rui/) · [Licenza CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[Workflow da importare](../workflows/rui.json) · [Configurazione e recupero](../CONFIGURAZIONE.md) · [Actor su Apify](https://apify.com/beyondforge/rui-ivass-insurance-intermediaries) · [Struttura CSV di esempio](../examples/rui-societa.csv).

I dati di esempio sono inventati. Sostituiscili con identificativi societari autorizzati prima di attivare il monitoraggio.

Se la fonte impiega più della finestra di attesa, il registro conserva la run già avviata. Lascia attiva la cadenza normale: il controllo successivo rilegge quella stessa run. L’esito societario arriva dopo la verifica della fonte, dei dati di iscrizione e degli addebiti.
