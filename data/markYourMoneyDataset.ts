import type { Category, Group, Option } from "../lib/types";

const makeOption = (
  categoryId: string,
  groupId: string,
  bucket: Option["bucket"],
  id: string,
  name: string,
  cost: number
): Option => ({
  id,
  name,
  cost,
  bucket,
  categoryId,
  groupId
});

const simpananGroups: Group[] = [
  {
    id: "simpanan-kadar",
    name: "KADAR SIMPANAN",
    rule: "single",
    options: [
      makeOption(
        "simpanan",
        "simpanan-kadar",
        "Simpanan",
        "simpanan-kadar-5",
        "5% daripada pendapatan",
        2
      ),
      makeOption(
        "simpanan",
        "simpanan-kadar",
        "Simpanan",
        "simpanan-kadar-10",
        "10% daripada pendapatan",
        3
      ),
      makeOption(
        "simpanan",
        "simpanan-kadar",
        "Simpanan",
        "simpanan-kadar-tiada",
        "TIADA",
        0
      )
    ]
  },
  {
    id: "simpanan-tambahan",
    name: "SIMPANAN TAMBAHAN",
    rule: "multi",
    options: [
      makeOption(
        "simpanan",
        "simpanan-tambahan",
        "Simpanan",
        "simpanan-tabung-duit",
        "Tabung duit",
        1
      ),
      makeOption(
        "simpanan",
        "simpanan-tambahan",
        "Simpanan",
        "simpanan-melabur-persaraan",
        "Melabur untuk persaraan",
        2
      ),
      makeOption(
        "simpanan",
        "simpanan-tambahan",
        "Simpanan",
        "simpanan-amal-zakat",
        "5% kepada amal atau zakat",
        2
      )
    ]
  }
];

export const categories: Category[] = [
  {
    id: "simpanan",
    name: "SIMPANAN",
    bucket: "Simpanan",
    groups: simpananGroups
  },
  {
    id: "pengangkutan",
    name: "PENGANGKUTAN",
    bucket: "Komitmen",
    groups: [
      {
        id: "pengangkutan-default",
        name: "PENGANGKUTAN",
        rule: "single",
        options: [
          makeOption(
            "pengangkutan",
            "pengangkutan-default",
            "Komitmen",
            "pengangkutan-berjalan-berbasikal",
            "Berjalan atau Berbasikal",
            0
          ),
          makeOption(
            "pengangkutan",
            "pengangkutan-default",
            "Komitmen",
            "pengangkutan-naik-bas-kereta-api",
            "Naik bas atau kereta api",
            1
          ),
          makeOption(
            "pengangkutan",
            "pengangkutan-default",
            "Komitmen",
            "pengangkutan-pandu-kereta-keluarga",
            "Pandu kereta keluarga, beli petrol",
            2
          ),
          makeOption(
            "pengangkutan",
            "pengangkutan-default",
            "Komitmen",
            "pengangkutan-kereta-terpakai",
            "Beli kereta terpakai & beli petrol",
            3
          ),
          makeOption(
            "pengangkutan",
            "pengangkutan-default",
            "Komitmen",
            "pengangkutan-kereta-baru",
            "Beli kereta baru & beli petrol",
            4
          )
        ]
      }
    ]
  },
  {
    id: "perumahan-utiliti",
    name: "PERUMAHAN & UTILITI",
    bucket: "Komitmen",
    groups: [
      {
        id: "perumahan-utiliti-default",
        name: "PERUMAHAN & UTILITI",
        rule: "single",
        options: [
          makeOption(
            "perumahan-utiliti",
            "perumahan-utiliti-default",
            "Komitmen",
            "perumahan-saudara-mara",
            "Tinggal bersama saudara-mara & berkongsi utiliti",
            2
          ),
          makeOption(
            "perumahan-utiliti",
            "perumahan-utiliti-default",
            "Komitmen",
            "perumahan-apartment-rakan",
            "Apartment dengan rakan sebilik, kongsi bilik dan utiliti dikongsi",
            3
          ),
          makeOption(
            "perumahan-utiliti",
            "perumahan-utiliti-default",
            "Komitmen",
            "perumahan-apartment-sendiri",
            "Apartment milik anda sendiri",
            4
          )
        ]
      }
    ]
  },
  {
    id: "insurans",
    name: "INSURANS",
    bucket: "Komitmen",
    groups: [
      {
        id: "insurans-default",
        name: "INSURANS",
        rule: "multi",
        options: [
          makeOption(
            "insurans",
            "insurans-default",
            "Komitmen",
            "insurans-kesihatan-dan-perubatan",
            "Insurans Kesihatan dan Perubatan",
            1
          ),
          makeOption(
            "insurans",
            "insurans-default",
            "Komitmen",
            "insurans-kereta-motor",
            "Insurans Kereta & Motor",
            1
          ),
          makeOption(
            "insurans",
            "insurans-default",
            "Komitmen",
            "insurans-rumah",
            "Insurans Rumah",
            1
          ),
          makeOption(
            "insurans",
            "insurans-default",
            "Komitmen",
            "insurans-perjalanan",
            "Insurans Perjalanan",
            1
          ),
          makeOption(
            "insurans",
            "insurans-default",
            "Komitmen",
            "insurans-kemalangan-diri",
            "Insurans Kemalangan diri",
            1
          )
        ]
      }
    ]
  },
  {
    id: "makanan",
    name: "MAKANAN",
    bucket: "Komitmen",
    groups: [
      {
        id: "makanan-default",
        name: "MAKANAN",
        rule: "single",
        options: [
          makeOption(
            "makanan",
            "makanan-default",
            "Komitmen",
            "makanan-di-rumah",
            "Makan di rumah, bawa bekal makan tengah hari, makan malam di luar sekali seminggu",
            2
          ),
          makeOption(
            "makanan",
            "makanan-default",
            "Komitmen",
            "makanan-segera",
            "Makanan segera untuk makan tengah hari, makan malam di luar sekali seminggu, makanan lain di rumah",
            3
          ),
          makeOption(
            "makanan",
            "makanan-default",
            "Komitmen",
            "makanan-di-luar",
            "Semua hidangan di luar",
            4
          )
        ]
      }
    ]
  },
  {
    id: "telefon-internet",
    name: "TELEFON & INTERNET",
    bucket: "Komitmen",
    groups: [
      {
        id: "telefon-internet-default",
        name: "TELEFON & INTERNET",
        rule: "single",
        options: [
          makeOption(
            "telefon-internet",
            "telefon-internet-default",
            "Komitmen",
            "telefon-pintar",
            "Telefon pintar",
            2
          ),
          makeOption(
            "telefon-internet",
            "telefon-internet-default",
            "Komitmen",
            "telefon-kongsi-internet",
            "Kongsi internet, kelajuan lebih perlahan",
            1
          ),
          makeOption(
            "telefon-internet",
            "telefon-internet-default",
            "Komitmen",
            "telefon-internet-pantas",
            "Internet pantas, sesuai untuk penstriman video",
            2
          )
        ]
      }
    ]
  },
  {
    id: "keseronokan",
    name: "KESERONOKAN",
    bucket: "Belanja",
    groups: [
      {
        id: "keseronokan-default",
        name: "KESERONOKAN",
        rule: "single",
        options: [
          makeOption(
            "keseronokan",
            "keseronokan-default",
            "Belanja",
            "keseronokan-percuma",
            "Mendaki, berjalan-jalan, bersantai dengan kawan-kawan, perpustakaan, acara tempatan percuma",
            0
          ),
          makeOption(
            "keseronokan",
            "keseronokan-default",
            "Belanja",
            "keseronokan-tv",
            "TV, makanan ringan, bersiar-siar",
            2
          ),
          makeOption(
            "keseronokan",
            "keseronokan-default",
            "Belanja",
            "keseronokan-wayang",
            "Pergi menonton wayang",
            2
          ),
          makeOption(
            "keseronokan",
            "keseronokan-default",
            "Belanja",
            "keseronokan-gim",
            "Kelas kecergasan / keahlian gim",
            1
          ),
          makeOption(
            "keseronokan",
            "keseronokan-default",
            "Belanja",
            "keseronokan-seni",
            "Seni, fotografi, hobi muzik",
            2
          ),
          makeOption(
            "keseronokan",
            "keseronokan-default",
            "Belanja",
            "keseronokan-percutian",
            "Percutian / melancong",
            3
          )
        ]
      }
    ]
  },
  {
    id: "hadiah",
    name: "HADIAH",
    bucket: "Belanja",
    groups: [
      {
        id: "hadiah-default",
        name: "HADIAH",
        rule: "single",
        options: [
          makeOption(
            "hadiah",
            "hadiah-default",
            "Belanja",
            "hadiah-buat",
            "Buat hadiah",
            1
          ),
          makeOption(
            "hadiah",
            "hadiah-default",
            "Belanja",
            "hadiah-kecil",
            "Beli hadiah kecil sekali-sekala",
            2
          ),
          makeOption(
            "hadiah",
            "hadiah-default",
            "Belanja",
            "hadiah-kerap",
            "Beli hadiah dengan kerap",
            4
          )
        ]
      }
    ]
  },
  {
    id: "perabot-barang-rumah",
    name: "PERABOT & BARANG RUMAH",
    bucket: "Belanja",
    groups: [
      {
        id: "perabot-barang-rumah-default",
        name: "PERABOT & BARANG RUMAH",
        rule: "single",
        options: [
          makeOption(
            "perabot-barang-rumah",
            "perabot-barang-rumah-default",
            "Belanja",
            "perabot-terpakai-keluarga",
            "Guna barang terpakai dari keluarga/kawan",
            0
          ),
          makeOption(
            "perabot-barang-rumah",
            "perabot-barang-rumah-default",
            "Belanja",
            "perabot-sewa",
            "Sewa perabot atau tinggal di apartmen berperabot",
            1
          ),
          makeOption(
            "perabot-barang-rumah",
            "perabot-barang-rumah-default",
            "Belanja",
            "perabot-jualan-garaj",
            "Beli barang terpakai di jualan garaj/kedai barangan terpakai",
            1
          ),
          makeOption(
            "perabot-barang-rumah",
            "perabot-barang-rumah-default",
            "Belanja",
            "perabot-baru",
            "Beli perabot baru",
            2
          )
        ]
      }
    ]
  },
  {
    id: "penjagaan-peribadi",
    name: "PENJAGAAN PERIBADI",
    bucket: "Belanja",
    groups: [
      {
        id: "penjagaan-peribadi-default",
        name: "PENJAGAAN PERIBADI",
        rule: "single",
        options: [
          makeOption(
            "penjagaan-peribadi",
            "penjagaan-peribadi-default",
            "Belanja",
            "penjagaan-asas",
            "Kebersihan asas: syampu, produk rambut, alat solek",
            1
          ),
          makeOption(
            "penjagaan-peribadi",
            "penjagaan-peribadi-default",
            "Belanja",
            "penjagaan-potongan",
            "Potongan rambut sekali-sekala, atau janji temu kuku",
            2
          ),
          makeOption(
            "penjagaan-peribadi",
            "penjagaan-peribadi-default",
            "Belanja",
            "penjagaan-profesional",
            "Janji temu rambut/kuku profesional secara berkala, alat solek mewah",
            3
          )
        ]
      }
    ]
  },
  {
    id: "pakaian-dobi",
    name: "PAKAIAN & DOBI",
    bucket: "Belanja",
    groups: [
      {
        id: "pakaian",
        name: "PAKAIAN",
        rule: "single",
        options: [
          makeOption(
            "pakaian-dobi",
            "pakaian",
            "Belanja",
            "pakaian-apa-ada",
            "Pakai apa yang anda ada",
            0
          ),
          makeOption(
            "pakaian-dobi",
            "pakaian",
            "Belanja",
            "pakaian-terpakai",
            "Beli-belah di kedai barangan terpakai",
            1
          ),
          makeOption(
            "pakaian-dobi",
            "pakaian",
            "Belanja",
            "pakaian-jualan-murah",
            "Beli-belah di rak jualan murah",
            1
          ),
          makeOption(
            "pakaian-dobi",
            "pakaian",
            "Belanja",
            "pakaian-satu-barang",
            "Beli satu barang baru setiap bulan, harga penuh",
            1
          ),
          makeOption(
            "pakaian-dobi",
            "pakaian",
            "Belanja",
            "pakaian-dua-barang",
            "Beli dua barang baru setiap bulan, harga penuh",
            3
          )
        ]
      },
      {
        id: "dobi",
        name: "DOBI",
        rule: "single",
        options: [
          makeOption(
            "pakaian-dobi",
            "dobi",
            "Belanja",
            "dobi-rumah-ibu-bapa",
            "Basuh pakaian di rumah ibu bapa atau rumah kawan",
            0
          ),
          makeOption(
            "pakaian-dobi",
            "dobi",
            "Belanja",
            "dobi-layan-diri",
            "Pergi ke kedai dobi layan diri",
            1
          ),
          makeOption(
            "pakaian-dobi",
            "dobi",
            "Belanja",
            "dobi-apartment",
            "Apartment anda mempunyai mesin basuh dan pengering",
            1
          )
        ]
      }
    ]
  },
  {
    id: "tambahan",
    name: "TAMBAHAN",
    bucket: "Belanja",
    groups: [
      {
        id: "tambahan-default",
        name: "TAMBAHAN",
        rule: "single",
        options: [
          makeOption(
            "tambahan",
            "tambahan-default",
            "Belanja",
            "tambahan-saluran-tv",
            "Saluran TV tambahan",
            1
          ),
          makeOption(
            "tambahan",
            "tambahan-default",
            "Belanja",
            "tambahan-penstriman",
            "Langganan perkhidmatan penstriman video",
            1
          ),
          makeOption(
            "tambahan",
            "tambahan-default",
            "Belanja",
            "tambahan-perisian",
            "Langganan perisian atau permainan",
            2
          )
        ]
      }
    ]
  }
];

export const optionById: Record<string, Option> = {};
export const groupMetaById: Record<
  string,
  { name: string; rule: Group["rule"]; optionIds: string[]; categoryId: string }
> = {};

categories.forEach((category) => {
  category.groups.forEach((group) => {
    groupMetaById[group.id] = {
      name: group.name,
      rule: group.rule,
      optionIds: [],
      categoryId: category.id
    };

    group.options.forEach((option) => {
      optionById[option.id] = option;
      groupMetaById[group.id].optionIds.push(option.id);
    });
  });
});
