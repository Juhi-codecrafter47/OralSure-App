// // src/screens/Main/HistoryScreen.tsx
// import React, { useEffect, useState } from 'react';
// import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, ActivityIndicator, SafeAreaView } from 'react-native';
// import { StackScreenProps } from '@react-navigation/stack';
// import { MainStackParamList } from '../../navigation/AppNavigator';
// import { supabase } from '../../services/Supabase';

// interface ScanRecord {
//     id: number;
//     created_at: string;
//     image_url: string;
//     displayUrl?: string; 
//     diagnosis_result: string;
//     scan_type: string;
// }

// type HistoryScreenProps = StackScreenProps<MainStackParamList, 'History'> & {
//     onSignOut: () => void; 
// };

// const HistoryScreen: React.FC<HistoryScreenProps> = ({ navigation, onSignOut }) => {
//     const [scans, setScans] = useState<ScanRecord[]>([]);
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         fetchScans();
//     }, []);

//     const fetchScans = async () => {
//         try {
//             const { data: { user } } = await supabase.auth.getUser();
//             if (!user) return;

//             const { data, error } = await supabase
//                 .from('scans')
//                 .select('*')
//                 .eq('user_id', user.id)
//                 .order('created_at', { ascending: false });

//             if (error) throw error;

//             const scansWithLinks = await Promise.all(data.map(async (scan) => {
//                 let imagePath = scan.image_url ? scan.image_url.trim() : null; 
                
//                 if (!imagePath) return { ...scan, displayUrl: null };

//                 // Robust Path Cleaning
//                 if (imagePath.includes('reports/')) {
//                     imagePath = imagePath.split('reports/')[1].trim();
//                 } else if (imagePath.includes('http')) {
//                     const parts = imagePath.split('/');
//                     const fileName = parts[parts.length - 1].split('?')[0].trim(); // Remove query params if any
//                     imagePath = `${user.id}/${fileName}`; 
//                 }

//                 const { data: signedData, error: signedError } = await supabase.storage
//                     .from('reports')
//                     .createSignedUrl(imagePath, 3600);

//                 if (signedError) {
//                     console.error(`Supabase Error for path [${imagePath}]:`, signedError.message);
//                 }

//                 return { ...scan, displayUrl: signedData?.signedUrl };
//             }));

//             setScans(scansWithLinks);
//         } catch (err) {
//             console.error("Error fetching history:", err);
//         } finally {
//             setLoading(false);
//         }
//     };

//     const renderItem = ({ item }: { item: ScanRecord }) => (
//         <TouchableOpacity 
//             style={styles.card}
//             onPress={() => navigation.navigate('Report', { 
//                 imageUrl: item.displayUrl, 
//                 diagnosis: item.diagnosis_result 
//             })}
//         >
//             <Image 
//                 source={{ uri: item.displayUrl }} 
//                 style={styles.thumbnail} 
//                 resizeMode="cover"
//             />
//             <View style={styles.info}>
//                 <Text style={styles.date}>{new Date(item.created_at).toLocaleDateString()}</Text>
//                 <Text style={styles.diagnosis} numberOfLines={1}>{item.diagnosis_result}</Text>
//             </View>
//         </TouchableOpacity>
//     );

//     if (loading) return (
//         <View style={styles.centered}>
//             <ActivityIndicator size="large" color="#E9574A" />
//         </View>
//     );

//     return (
//         <SafeAreaView style={styles.container}>
//             <View style={styles.content}>
//                 <Text style={styles.header}>Your Scans</Text>
//                 <FlatList 
//                     data={scans}
//                     keyExtractor={(item) => item.id.toString()}
//                     renderItem={renderItem}
//                     contentContainerStyle={styles.listPadding}
//                     ListEmptyComponent={<Text style={styles.empty}>No scans found yet.</Text>}
//                 />
//             </View>
//         </SafeAreaView>
//     );
// };

// const styles = StyleSheet.create({
//     container: { flex: 1, backgroundColor: '#f8f9fa' },
//     content: { flex: 1, paddingHorizontal: 20, paddingTop: 10 },
//     header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: '#333' },
//     card: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 12, padding: 12, marginBottom: 15, elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
//     thumbnail: { width: 80, height: 80, borderRadius: 8, backgroundColor: '#eee' },
//     info: { marginLeft: 15, justifyContent: 'center', flex: 1 },
//     date: { fontSize: 14, color: '#888' },
//     diagnosis: { fontSize: 16, fontWeight: 'bold', color: '#E9574A', marginTop: 4 },
//     empty: { textAlign: 'center', marginTop: 50, color: '#999' },
//     centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
//     listPadding: { paddingBottom: 20 }
// });

// export default HistoryScreen;