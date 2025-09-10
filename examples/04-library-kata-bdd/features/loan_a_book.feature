# language: it
Funzionalità: Registrare un prestito di un libro

  Scenario: Libro presente in archivio
    Dato che il libro "Il Signore degli Anelli" è presente in archivio
    E il numero di copie del libro è pari a 1
    Quando l'utente richiede il prestito del libro
    Allora il libro viene consegnato
    E il numero di copie del libro è pari a 0

  Scenario: Libro non presente in archivio
    Dato che il libro "Il Nome della Rosa" NON è presente in archivio
    Quando l'utente richiede il prestito del libro
    Allora il prestito non può essere effettuato

  Scenario: Libro presente in archivio ma non disponibile
    Dato che il libro "1984" è presente in archivio
    E il numero di copie del libro è pari a 0
    Quando l'utente richiede il prestito del libro
    Allora il prestito non può essere effettuato
    E il libro viene prenotato
