"use client";

import { useActionState } from "react";
import { kirimPesan } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import TombolKirim from "@/components/TombolKirim";
import { toast } from "sonner";

export default function FormBukuTamu() {

    async function kirimDanBeritahu(stateSebelum, formData) {
        const hasil = await kirimPesan(stateSebelum, formData);
        if (hasil.berhasil) {
            toast.success(hasil.berhasil);
        }
        return hasil;
    }

    const [state, formAction] = useActionState(kirimDanBeritahu, {});

    return (
        <form action={formAction} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="nama">Nama</Label>
                <Input id="nama" name="nama" defaultValue={state.nama} placeholder="Contoh: Riby Artaa" />
            </div>
            <div className="space-y-2">
                <Label htmlFor="pesan">Pesan</Label>
                <Textarea id="pesan" name="pesan" defaultValue={state.pesan} rows={4} maxLength={300} placeholder="Tulis kesan atau sapaanmu" />
            </div>

            <TombolKirim teks="Kirim Pesan" />
            {state.error && <p className="text-sm text-aksen">{state.error}</p>}
            {state.berhasil && <p className="text-sm font-medium text-primary">{state.berhasil}</p>}
        </form>
    );
}