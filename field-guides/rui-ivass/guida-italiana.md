# Come verificare l’iscrizione RUI di una società di intermediazione

Un broker riceve il numero RUI di una società con cui sta per lavorare. Prima di aprire la pratica deve verificare che il numero corrisponda alla denominazione comunicata, che la società risulti operativa e a quale data si riferisca il riscontro. Per una verifica singola può consultare gratuitamente il registro intermediari assicurativi di IVASS. BeyondForge restituisce gli stessi riferimenti della fonte in campi strutturati, utili a chi deve documentare il controllo nel proprio gestionale. [Registro ufficiale IVASS](https://www.ivass.it/consumatori/rui/)

## Verifica una società con il suo numero di iscrizione RUI

1. Nella scheda **Input**, sotto **Operazione**, scegli **Verifica in serie**. In **Tipo di verifica** scegli **Numero RUI**. Inserisci in **Valori da verificare** il solo numero della società con cui stai per lavorare. Lascia attive le informazioni sulla fonte. [Apri RUI IVASS in italiano](https://apify.com/beyondforge/rui-ivass-insurance-intermediaries)
2. Prima dell’avvio controlla listino e limite di spesa. Nel caso verificato a 1.024 MiB gli eventi nominali sono **0,030 USD per l’avvio** e **0,001 USD per una verifica con una sola unità**, anche con un esito valido senza corrispondenze. Il totale di questo caso è **0,031 USD**. Una verifica con più corrispondenze può comportare più unità. Controlla memoria, prezzi, condizioni del tuo account e risorse applicabili prima di avviare lavori diversi. [Listino BeyondForge su Apify](https://apify.com/beyondforge/rui-ivass-insurance-intermediaries/pricing)
3. Apri **Output** e scegli **Risultati della verifica**. Controlla se è stata trovata una sola società e confronta numero RUI, denominazione, sezione e stato operativo con la pratica. Per chi usa l’API, una corrispondenza societaria univoca ha `matchStatus=exact_unique`, `matchCount=1` e `entityType=company` nel primo elemento di `matches`. I campi da confrontare sono `ruiNumber`, `displayName`, `section` e `operational`. In caso di divergenza verifica direttamente sul portale IVASS.
4. Annota `source.provider`, `source.snapshotDate` e `source.retrievedAt`. Il primo identifica la fonte. Il secondo indica la data dei dati. Il terzo indica quando l’Actor li ha acquisiti. Conserva i soli campi necessari, con accessi e scadenza stabiliti dalla tua organizzazione.

### Quale build usare per questa pratica

La scheda principale usa la versione **0.3.1** con istruzioni in italiano. Puoi anche partire dall’esempio precompilato sulla **0.2.1**. In quell’interfaccia trovi **Batch verify**, **RUI number**, **Values to verify** e, in Output, **Verification results**. Sostituisci il numero dell’esempio con quello societario da controllare. [Apri l’esempio per numero RUI](https://apify.com/beyondforge/rui-ivass-insurance-intermediaries/examples/verifica-iscrizione-rui-per-numero)

Le Task con selettore 0.2.1 sono `cerca-iscritti-rui-ivass`, `esporta-il-registro-rui-ivass` e `verifica-iscrizione-rui-per-numero`. La Task di verifica propone un solo numero societario e conserva la provenienza IVASS. Il tag `latest` (build storica 0.0.17) resta fissato su `crea-profilo-completo-intermediario-rui`, `esporta-relazioni-e-collaboratori-rui` e `monitora-variazioni-rui-ivass`.

### Come leggere l’assenza di risultati

Una verifica per dominio con `matchStatus=not_found` e `matchCount=0` indica che il dominio non compare nell’elenco dei siti di quello snapshot. L’impresa può comunque essere iscritta al RUI. Usa il numero societario e verifica presso IVASS prima di una decisione sulla controparte. Un errore o un timeout della fonte lascia la pratica in stato **verifica da effettuare**. [Fonte IVASS](https://www.ivass.it/consumatori/rui/)

### Esempi gratuiti offline

La [ricevuta sintetica](verifica-societaria-sintetica.json) illustra i campi utili di un esito positivo e di un dominio assente. La [scheda per la pratica](scheda-verifica-societaria.xlsx) e il [caso DEMO-01](caso-societario.json) illustrano anche il precedente esempio di ricerca di una sola società operativa. Tale ricerca generica estrae una riga dal registro e richiede un confronto successivo con l’identità dichiarata dalla controparte. Tutti questi file si aprono senza account e senza costi.

### Fonte e portata delle prove

IVASS pubblica i dati del RUI con aggiornamento giornaliero. BeyondForge è il fornitore indipendente dell’Actor e dichiara nel README le normalizzazioni e le unioni dei dati. Conserva la titolarità IVASS, la provenienza, la licenza e l’indicazione delle trasformazioni quando condividi dati adattati. La verifica cloud documentata sulla build 0.2.1 ha riguardato un solo numero univoco di società operativa e un solo dominio riservato senza risultati su account Free. Il percorso Paid non è stato collaudato in cloud. L’uso nella propria organizzazione è soggetto alle condizioni del conto Apify. Per le decisioni professionali consulta il registro ufficiale. [Scheda dell’Actor e nove distribuzioni](https://apify.com/beyondforge/rui-ivass-insurance-intermediaries) · [Licenza CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.it)
