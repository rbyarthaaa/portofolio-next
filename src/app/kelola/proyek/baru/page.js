import { ubahProyek } from "../../actions";
import { Card, CardContent } from "@/components/ui/card";
import { sudahMasuk } from "@/lib/pin";
import { redirect } from "next/navigation";
import { tambahProyek } from "../../actions";
import FormProyek from "@/components/FormProyek";

export const metadata = {
    title: "Tambah Proyek",
};

export default async function TambahProyek() {
    if ( !(await sudahMasuk())) {
        redirect("/kelola");
    }

    const proyekKosong = {
        id: "",
        judul: "",
        slug: "",
        kategori: "",
        minggu: "",
        deskripsi: "",
        fitur: [],
        gambar_url: "",
    };

    return (
        <main className="mx-auto w-full-2xl px-4 py-10">
            <h1 className="text-3xl font-bold text-primary">
                Tambah Proyek
            </h1>

            <Card className="mt-6">
                <CardContent>
                    <FormProyek
                    aksi={tambahProyek}
                    proyek={proyekKosong}
                    teksTombol="Simpan Proyek"
                />
                </CardContent>
            </Card>
        </main>
    );
}