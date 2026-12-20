import type {
    PrintableOrder,
    PrinterConfig,
    ReceiptBlockKey,
    ReceiptBlockMetaMap,
} from '@/types';

export const DEFAULT_RECEIPT_BLOCK_ORDER: ReceiptBlockKey[] = [
    'HEADER',
    'CUSTOMER',
    'ITEMS',
    'NOTES',
    'STATUS',
    'FOOTER',
];

export const DEFAULT_PRINTER_CONFIG: PrinterConfig = {
    storeName: 'SATE BERINGIN PAK MAIL',
    storeSubtitle: 'Salatiga • Sate Ayam Daging Murni',
    storePhone: 'WA: 0856-4008-0404',
    footerMessage:
        'Terima kasih atas pesanan Anda!\nSimpan nota ini sebagai bukti pengambilan.',
    showTime: true,
    showSource: true,
    showNotes: true,
    showCashier: true,
    blockOrder: [...DEFAULT_RECEIPT_BLOCK_ORDER],
    paperSize: '58mm',
    connectionType: 'BROWSER',
    printCopies: '1',
    autoPrint: false,
};

export const RECEIPT_BLOCK_META: ReceiptBlockMetaMap = {
    HEADER: {
        label: 'Header Usaha & Nomor Nota',
        desc: 'Nama toko, alamat, no. WA & kode order',
    },
    CUSTOMER: {
        label: 'Identitas Pelanggan & Waktu',
        desc: 'Nama pemesan, jam ambil & kanal',
    },
    ITEMS: {
        label: 'Daftar Menu & Total Tagihan',
        desc: 'Rincian tusuk sate, lontong, tambahan & total',
    },
    NOTES: {
        label: 'Catatan Dapur',
        desc: 'Instruksi khusus sambal / bumbu',
    },
    STATUS: {
        label: 'Status Pembayaran',
        desc: 'Label LUNAS / BELUM LUNAS & metode bayar',
    },
    FOOTER: {
        label: 'Pesan Penutup (Footer)',
        desc: 'Ucapan terima kasih di bagian bawah struk',
    },
};

export const RECEIPT_PREVIEW_SAMPLE_ORDER: PrintableOrder = {
    id: 'ORD-102',
    date: '19/11/2026',
    customerName: 'Ibu Rina (Salatiga)',
    pickupTime: '17:00',
    source: 'WA_AI',
    sateQty: 100,
    lontongQty: 25,
    addons: [{ name: 'Kerupuk Putih', qty: 10, price: 2000 }],
    notes: 'Bumbu pedas sedang',
    paymentStatus: 'LUNAS',
    paymentMethod: 'TUNAI',
};