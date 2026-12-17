import { Suspense } from "react";

export default function KelolaLayout({ children }) {
    return (
        <Suspense
            fallback={
                <div className="p-6 text-center text-muted-foreground">
                    Memuat halaman kelola...
                </div>
            }
        >
            {children}
        </Suspense>
    );
}
