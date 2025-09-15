using {
    cuid,
    managed
} from '@sap/cds/common';

entity Books : cuid, managed {
    title   : String(111);
    author  : String(111);
    stock   : Integer;
    price   : Decimal(9, 2);
    authors : Association to many authors
                  on authors.name = author;
}

entity authors : cuid, managed {
    name    : String(111);
    age     : Integer;
    country : String(111);
}
