// src/services/aiService.ts
import { supabase } from './Supabase';

const uploadResultToSupabase = async (userId: string, hfImageUrl: string): Promise<string> => {
    try {
        // 1. Fetch image directly as ArrayBuffer (works in RN CLI, no FileReader/Blob needed)
        const response = await fetch(hfImageUrl);
        if (!response.ok) throw new Error(`AI Source Unreachable: ${response.status}`);

        const arrayBuffer = await response.arrayBuffer();

        // 2. Define path
        const fileName = `${Date.now()}_result.jpg`;
        const filePath = `${userId}/${fileName}`;

        // 3. Upload directly using ArrayBuffer — no base64 conversion needed
        const { data, error } = await supabase.storage
            .from('reports')
            .upload(filePath, arrayBuffer, {
                contentType: 'image/jpeg',
                upsert: true,
            });

        if (error) {
            console.error("Supabase Storage Error:", JSON.stringify(error));
            throw error;
        }

        return data.path;
    } catch (error: any) {
        console.error("Storage Upload Failed:", error.message);
        throw error;
    }
};

export const saveScanRecord = async (
    userId: string,
    tempImageUrl: string,
    diagnosis: any,
    scanType: string
) => {
    try {
        // STEP 1: Persist the image to permanent storage
        const storagePath = await uploadResultToSupabase(userId, tempImageUrl);

        // STEP 2: Prepare the diagnosis text
        const diagnosisLabel = typeof diagnosis === 'string'
            ? diagnosis
            : (diagnosis?.label || "Condition Detected");

        // STEP 3: Determine severity
        const severity = diagnosisLabel.toLowerCase().includes('healthy') ? 'normal' : 'high';

        // STEP 4: Save record to PostgreSQL 'reports' table
        const { data, error } = await supabase
            .from('reports')
            .insert([
                {
                    user_id: userId,
                    image_url: storagePath,
                    diagnosis: diagnosisLabel,
                    diagnosis_result: diagnosisLabel,
                    final_severity: severity,
                    scan_type: scanType,
                    created_at: new Date().toISOString(),
                },
            ])
            .select();

        if (error) {
            console.error("Supabase Insert Error:", error.message);
            throw error;
        }

        return data;
    } catch (error: any) {
        console.error("Full Save Process Failed:", error.message);
        throw error;
    }
};