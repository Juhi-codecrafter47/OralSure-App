import React, { useEffect, useState } from 'react';
import { 
    View, 
    Text, 
    FlatList, 
    StyleSheet, 
    TouchableOpacity, 
    SafeAreaView, 
    ActivityIndicator,
    Dimensions 
} from 'react-native';
import { supabase } from '../../services/Supabase';
import { useTranslation } from 'react-i18next';
import { StackScreenProps } from '@react-navigation/stack';
import { MainStackParamList } from '../../navigation/AppNavigator';

const { width } = Dimensions.get('window');

interface Props {
    navigation: any; // Or your specific navigation prop type
    route: any;
    onSignOut: () => void; // <--- Add this line
}


const HistoryScreen: React.FC<Props> = ({ navigation }) => {
    const { t } = useTranslation();
    const [reports, setReports] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        try {
            setLoading(true);
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            const { data, error } = await supabase
                .from('reports') // Ensure this matches your table name in Supabase
                .select('*')
                .eq('user_id', user.id)
                .order('created_at', { ascending: false });

            if (error) throw error;
            setReports(data || []);
        } catch (error) {
            console.error("Error fetching history:", error);
        } finally {
            setLoading(false);
        }
    };

    const renderItem = ({ item }: { item: any }) => {
        const isHealthy = item.diagnosis_result.toLowerCase().includes('healthy');
        
        return (
            <TouchableOpacity 
                style={styles.reportCard}
                onPress={() => navigation.navigate('Report', { 
                    imageUrl: item.image_url, 
                    diagnosis: item.diagnosis_result 
                })}
            >
                <View style={styles.cardHeader}>
                    <Text style={styles.dateText}>
                        {new Date(item.created_at).toLocaleDateString(undefined, { 
                            day: 'numeric', month: 'short', year: 'numeric' 
                        })}
                    </Text>
                    <View style={[styles.badge, { backgroundColor: isHealthy ? '#e8f5e9' : '#ffebee' }]}>
                        <Text style={[styles.badgeText, { color: isHealthy ? '#2ecc71' : '#e74c3c' }]}>
                            {isHealthy ? 'Healthy' : 'Issue Detected'}
                        </Text>
                    </View>
                </View>
                <Text style={styles.diagnosisPreview} numberOfLines={1}>
                    {item.diagnosis_result}
                </Text>
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Scan History</Text>
            </View>

            {loading ? (
                <ActivityIndicator size="large" color="#FA8072" style={{ flex: 1 }} />
            ) : (
                <FlatList
                    data={reports}
                    keyExtractor={(item) => item.id}
                    renderItem={renderItem}
                    contentContainerStyle={styles.listContent}
                    ListEmptyComponent={
                        <View style={styles.emptyState}>
                            <Text style={styles.emptyText}>No reports found. Start a scan to see results here!</Text>
                        </View>
                    }
                    onRefresh={fetchHistory}
                    refreshing={loading}
                />
            )}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F8F9FA' },
    header: { padding: 20, backgroundColor: '#FFF', borderBottomWidth: 1, borderBottomColor: '#EEE' },
    headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#333' },
    listContent: { padding: 20 },
    reportCard: { 
        backgroundColor: '#FFF', 
        borderRadius: 12, 
        padding: 16, 
        marginBottom: 15,
        elevation: 2,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 5,
        shadowOffset: { width: 0, height: 2 }
    },
    cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
    dateText: { fontSize: 14, color: '#999', fontWeight: '500' },
    badge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
    badgeText: { fontSize: 12, fontWeight: 'bold' },
    diagnosisPreview: { fontSize: 18, fontWeight: '600', color: '#444' },
    emptyState: { marginTop: 100, alignItems: 'center' },
    emptyText: { color: '#AAA', textAlign: 'center', fontSize: 16 }
});

export default HistoryScreen;