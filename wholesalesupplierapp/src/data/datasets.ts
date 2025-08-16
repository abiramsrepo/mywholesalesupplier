// This file contains the raw data and parsing logic for the application.

// =================================================================
// Data Types
// =================================================================

export interface Customer {
  name: string;
  bp_group?: string;
  search_term?: string;
  contact_person?: string;
  payment_terms?: string;
  tax?: string;
  alternate_contact?: string;
}

export interface Supplier {
  name: string;
  code?: string;
  address?: string;
  country?: string;
  contact_person?: string;
  email?: string;
  fax?: string;
  telephone?: string;
  mobile?: string;
}

export interface Product {
  impaCode: string;
  productName: string;
  code: string;
  category: string;
  sku: string;
}

// =================================================================
// Raw Data
// =================================================================

const rawCustomerData = `
AL ENAYA CLEANING MATERIALS TRADING | BP Group: 2 | Search Term: A031 | Contact Person: 04-2288806 | Payment Terms: TP08 Cash on Delivery | Tax: 1.0 | Alternate Contact: MR. BARI
AKBAR TRADERS LLC | BP Group: 2 | Search Term: A040 | Contact Person: 04-2239439 | Payment Terms: TP05 Remittance after 60 days | Tax: 1.0 | Alternate Contact:
AMASCO LLC | BP Group: 2 | Search Term: A061 | Contact Person: 04-3243562 | Payment Terms: TP03 Remittance after 30 days | Tax: 1.0 | Alternate Contact: MR. JOSHI / MR. FELI
AL BWARDY TECHNICAL & INDUSTRIAL LLC | BP Group: 2 | Search Term: B003 | Contact Person: 04-3243199 | Payment Terms: TP03 Remittance after 30 days | Tax: 1.0 | Alternate Contact: MR. JENU
AL BWARDY MARINE ENGINEERING (LLC) | BP Group: 2 | Search Term: B024 | Contact Person: 04-3241005 | Payment Terms: TP03 Remittance after 30 days | Tax: 1.0 | Alternate Contact: MR.GEORGE KOSHY
CLASSIC MARINE EQUIPMENT TR LLC | BP Group: 2 | Search Term: C051 | Contact Person: 06-5651759 | Payment Terms: TP05 Remittance after 60 days | Tax: 1.0 | Alternate Contact: HAMZA DENJIPPADY
MIDDLE EAST FUJI INTERNAL PURCHASE / SALES | BP Group: 2 | Search Term: M900 | Contact Person: | Payment Terms: TP06 Remittance after 90 days | Tax: 1.0 | Alternate Contact:
PROFEN GENERAL TRADING LLC | BP Group: 2 | Search Term: P029 | Contact Person: 04 228 9947 | Payment Terms: TP08 Cash on Delivery | Tax: 1.0 | Alternate Contact: MR. MUFADDAL / SALES
SARSANWALA TRADING | BP Group: 2 | Search Term: S003 | Contact Person: 04-2221610 | Payment Terms: TP05 Remittance after 60 days | Tax: 1.0 | Alternate Contact: MR. MUQTIAR
SOLAS MARINE SERVICES CO (LLC) | BP Group: 2 | Search Term: S005 | Contact Person: 04-3241804 | Payment Terms: TP03 Remittance after 30 days | Tax: 1.0 | Alternate Contact: MR. KENNY PELO
SAFE TECHNICAL SUPPLY COMPANY LLC | BP Group: 2 | Search Term: S060 | Contact Person: +971 4 3243786 | Payment Terms: TP08 Cash on Delivery | Tax: 1.0 | Alternate Contact: FARIDA SURATWALA
STANDARD FABRICATION & ENG WORKS | BP Group: 2 | Search Term: S111 | Contact Person: 04-3331325 | Payment Terms: TP04 Remittance after 45 days | Tax: 1.0 | Alternate Contact: MR. JAIN KUTTAPPAN
TROTECH CO LLC | BP Group: 2 | Search Term: T005 | Contact Person: 04-2861682 | Payment Terms: TP08 Cash on Delivery | Tax: 1.0 | Alternate Contact: MR. MUSTAFA
WRIST EUROPE | BP Group: 2 | Search Term: 10DG | Contact Person: | Payment Terms: TP03 Remittance after 30 days | Tax: 2.0 | Alternate Contact:
DAMEN SHIPYARDS PARTS DIVISION | BP Group: 2 | Search Term: 10DY | Contact Person: | Payment Terms: TP03 Remittance after 30 days | Tax: 2.0 | Alternate Contact:
KLM ROYAL DUTCH AIRLINES | BP Group: 2 | Search Term: 1099 | Contact Person: | Payment Terms: TP03 Remittance after 30 days | Tax: 2.0 | Alternate Contact:
FLUIDES SERVICE DISTRIBUTION | BP Group: 2 | Search Term: 11AI | Contact Person: | Payment Terms: ADV Payable immediately Due net | Tax: 2.0 | Alternate Contact:
EURONAV SHIP MANAGEMENT SAS ANTWERP BRANCH | BP Group: 2 | Search Term: 1255 | Contact Person: 3-247-5070 | Payment Terms: TP03 Remittance after 30 days | Tax: 2.0 | Alternate Contact:
SAIPEM (PORTUGAL) COMERCIO MARITIMO SULDA | BP Group: 2 | Search Term: 1566 | Contact Person: | Payment Terms: TP03 Remittance after 30 days | Tax: 2.0 | Alternate Contact:
SIEMENS AG | BP Group: 2 | Search Term: 16ID | Contact Person: | Payment Terms: TP08 Cash on Delivery | Tax: 2.0 | Alternate Contact:
nan | BP Group: 2 | Search Term: 2000 | Contact Person: | Payment Terms: TP08 Cash on Delivery | Tax: | Alternate Contact:
BHATIA BROTHERS SHARJAH BRANCH | BP Group: 2 | Search Term: 40AA | Contact Person: | Payment Terms: TP03 Remittance after 30 days | Tax: 1.0 | Alternate Contact:
ABU DHABI NATIONAL OIL COMPANY | BP Group: 2 | Search Term: 40AG | Contact Person: | Payment Terms: TP03 Remittance after 30 days | Tax: 1.0 | Alternate Contact:
`;

const rawSupplierData = `
DUBAI DRY DOCKS | Code: D015 | Address: DUBAI | Country: | Contact Person: | Email: | Fax: 04-3450116 | Telephone: 04-3450626 | Mobile:
DUBAI DRY DOCKS - AFLOAT REPAIR DIVISION | Code: D016 | Address: DUBAI | Country: | Contact Person: | Email: | Fax: 04-3450116 | Telephone: 04-3450626 | Mobile:
DHL WORLDWIDE EXPRESS | Code: D018 | Address: DUBAI | Country: | Contact Person: | Email: | Fax: 04-2995112 | Telephone: 04-8004004 | Mobile:
DOLPHIN HEAVY EQUIPMENT. TRDG | Code: D020 | Address: SHARJAH | Country: | Contact Person: | Email: | Fax: 06-5321172 | Telephone: 06-5338938 | Mobile:
`;

const rawProductData = `
000001 - ROPE, POLYPROPYLENE, 12MM - 000001 - TOOLS & WORKSHOP
000002 - GASKET, RUBBER, ROUND - 000002 - CHEMICALS
000003 - VALVE, BALL, BRONZE - 000003 - HULL & STRUCTURE
000004 - ROPE, POLYPROPYLENE, 12MM - 000004 - CHEMICALS
000005 - PAINT, MARINE, WHITE - 000005 - ENGINE ROOM
`;


// =================================================================
// Parsing Functions
// =================================================================

function parseCustomerData(text: string): Customer[] {
  return text
    .trim()
    .split('\n')
    .map(line => {
      const parts = line.split('|').map(p => p.trim());
      if (parts.length < 2 || parts[0].toLowerCase() === 'nan') return null;

      const customer: Customer = { name: parts[0] };
      parts.slice(1).forEach(part => {
        const [key, ...valueParts] = part.split(':');
        const value = valueParts.join(':').trim();
        const keyClean = (key || '').trim().toLowerCase().replace(/\s+/g, '_');
        if (keyClean && value) {
          (customer as any)[keyClean] = value;
        }
      });
      return customer;
    })
    .filter((c): c is Customer => c !== null);
}

function parseSupplierData(text: string): Supplier[] {
    return text
    .trim()
    .split('\n')
    .map(line => {
      const parts = line.split('|').map(p => p.trim());
      if (parts.length < 2) return null;

      const supplier: Supplier = { name: parts[0] };
       parts.slice(1).forEach(part => {
        const [key, ...valueParts] = part.split(':');
        const value = valueParts.join(':').trim();
        const keyClean = (key || '').trim().toLowerCase().replace(/\s+/g, '_');
        if (keyClean && value) {
          (supplier as any)[keyClean] = value;
        }
      });
      return supplier;
    })
    .filter((s): s is Supplier => s !== null);
}

function parseProductData(text: string): Product[] {
  return text
    .trim()
    .split('\n')
    .map(line => {
      const parts = line.split(' - ').map(p => p.trim());
      if (parts.length < 4) return null;
      return {
        impaCode: parts[0],
        productName: parts[1],
        code: parts[2],
        category: parts[3],
        sku: `IMPA-${parts[0]}`,
      };
    })
    .filter((p): p is Product => p !== null);
}

// =================================================================
// Exported Datasets
// =================================================================

export const customers: Customer[] = parseCustomerData(rawCustomerData);
export const suppliers: Supplier[] = parseSupplierData(rawSupplierData);
export const products: Product[] = parseProductData(rawProductData);
