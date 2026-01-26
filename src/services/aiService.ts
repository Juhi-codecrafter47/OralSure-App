import { supabase } from './Supabase';

const HF_SPACE_URL = "https://juhi-birare-oral-sure-model.hf.space/gradio_api/call/predict_oral_health";

/**
 * HELPER: Downloads the AI result image and uploads it to permanent Supabase Storage.
 * This prevents broken links when Hugging Face temporary URLs expire.
 */
const uploadResultToSupabase = async (userId: string, hfImageUrl: string): Promise<string> => {
    try {
        // 1. Fetch the image data from the temporary HF URL
        const response = await fetch(hfImageUrl);
        const arrayBuffer = await response.arrayBuffer();
        
        // 2. Define a permanent path
        const fileName = `${userId}/${Date.now()}_result.jpg`;

        // 3. Upload to your existing 'oral-photos' bucket
        const { data, error } = await supabase.storage
            .from('reports')
            .upload(fileName, arrayBuffer, { 
                contentType: 'image/jpeg',
                upsert: true
            });

        if (error) throw error;

        // 4. Get and return the permanent Public URL
        const { data: { publicUrl } } = supabase.storage
            .from('reports')
            .getPublicUrl(fileName);

        return publicUrl;
    } catch (error) {
        console.error("Error persisting AI image:", error);
        return hfImageUrl; // Fallback to temp URL if upload fails
    }
};

/**
 * Helper to save the final result into your Supabase database.
 */
export const saveScanRecord = async (
    userId: string, 
    tempImageUrl: string, 
    diagnosis: any, 
    scanType: string
) => {
    // STEP 1: Move the image to permanent storage first!
    const permanentUrl = await uploadResultToSupabase(userId, tempImageUrl);

    // STEP 2: Save the record to the PostgreSQL table
    const { data, error } = await supabase
        .from('scans')
        .insert([
            {
                user_id: userId,
                image_url: permanentUrl, // Use the new permanent link
                diagnosis_result: typeof diagnosis === 'string' ? diagnosis : JSON.stringify(diagnosis),
                scan_type: scanType,
                created_at: new Date().toISOString(),
            },
        ])
        .select(); // Added .select() to return the saved row

    if (error) {
        console.error("Supabase Insert Error:", error.message);
        throw error;
    }
    return data;
};