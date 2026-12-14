"use client"

import ResetPassword from "@/features/components/reset-password/ResetPassword";
import {Suspense} from "react";

export default function Page() {
    return (
        <Suspense fallback={<p>Chargement...</p>}>
            <ResetPassword />
        </Suspense>
    );
}