import React, { useState, useCallback } from 'react';
import { 
    View, 
    Text, 
    FlatList, 
    TouchableOpacity, 
    StyleSheet, 
    ActivityIndicator, 
    Platform, 
    Dimensions,
    SafeAreaView,
    StatusBar
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { supabase } from '../../services/Supabase';
import HeaderMenu from '../../components/common/HeaderMenu';

const { width, height } = Dimensions.get('window');
const scale = (size: number) => (width / 375) * size;

const ReportsListScreen = ({ navigation, onSignOut }: any) => {
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchReports = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data, error } = await supabase
          .from('reports')
          .select('id, created_at, final_severity, image_url, diagnosis_result')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });

        if (error) throw error;
        if (data) {
          const uniqueReports = data.filter((item, index, self) =>
            index === self.findIndex((t) => t.id === item.id)
          );
          setReports(uniqueReports);
        }
      }
    } catch (err) {
      console.error("Error fetching clinical history:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(useCallback(() => { fetchReports(); }, []));

  const handleRefresh = () => {
    setRefreshing(true);
    fetchReports();
  };

  const renderReportItem = ({ item }: { item: any }) => {
    const isHighSeverity = item.final_severity?.toLowerCase() === 'high';
    
    return (
      <TouchableOpacity 
        activeOpacity={0.8}
        style={styles.reportCard}
        onPress={() => navigation.navigate('Report', { imageUrl: item.image_url, diagnosis: item.diagnosis_result })}
      >
        <View style={styles.cardInfo}>
          <Text style={styles.dateText}>
            {new Date(item.created_at).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}
          </Text>
          <Text style={styles.diagnosisPreview} numberOfLines={1}>
            {item.diagnosis_result || "Oral Scan"}
          </Text>
          <View style={[styles.severityBadge, { backgroundColor: isHighSeverity ? '#FFF5F4' : '#E1F3E1' }]}>
            <View style={[styles.dot, { backgroundColor: isHighSeverity ? '#E9574A' : '#2ecc71' }]} />
            <Text style={[styles.severityText, { color: isHighSeverity ? '#E9574A' : '#2ecc71' }]}>
              {item.final_severity?.toUpperCase() || 'NORMAL'}
            </Text>
          </View>
        </View>
        <Text style={styles.arrowIcon}>→</Text>
      </TouchableOpacity>
    );
  };

  if (loading) {
      return (
        <View style={styles.loaderContainer}>
            <ActivityIndicator size="large" color="#E9574A" />
        </View>
      );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      
      {/* Dynamic Header Component - Removed Curves */}
      <View style={styles.headerWrapper}>
        <HeaderMenu 
            title="Clinical History"
            navigation={navigation}
            onSignOut={onSignOut}
        />
      </View>

      <View style={styles.contentArea}>
        <FlatList
            data={reports}
            keyExtractor={(item) => item.id}
            renderItem={renderReportItem}
            contentContainerStyle={styles.listPadding}
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={() => (
                <Text style={styles.sectionSubtitle}>History of your diagnostic scans</Text>
            )}
            ListEmptyComponent={
                <View style={styles.emptyContainer}>
                    <Text style={{ fontSize: scale(40), marginBottom: 15 }}>📂</Text>
                    <Text style={styles.emptyTitle}>No Clinical Records</Text>
                    <Text style={styles.emptyText}>Perform a scan from the home screen to see your results here.</Text>
                </View>
            }
            onRefresh={handleRefresh}
            refreshing={refreshing}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
    safeArea: { 
        flex: 1, 
        backgroundColor: '#E9574A', 
    },
    headerWrapper: {
        backgroundColor: '#E9574A',
        // Increased height for dynamic spacing
        height: height * 0.14, 
        zIndex: 10,
    },
    contentArea: {
        flex: 1,
        backgroundColor: '#FFF',
    },
    listPadding: {
        paddingHorizontal: width * 0.05,
        paddingTop: 80,
        paddingBottom: 40,
    },
    sectionSubtitle: {
        fontSize: scale(14),
        color: '#6B7280',
        fontWeight: '500',
        marginBottom: 15,
        marginLeft: 5,
    },
    reportCard: { 
        backgroundColor: '#FFF', 
        padding: scale(18), 
        borderRadius: 16, 
        flexDirection: 'row', 
        alignItems: 'center',
        marginBottom: 12,
        // Responsive shadow
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 3,
        borderWidth: 1,
        borderColor: '#F1F3F5',
    },
    cardInfo: {
        flex: 1,
    },
    dateText: { 
        fontSize: scale(11), 
        fontWeight: '700', 
        color: '#9CA3AF',
        marginBottom: 4,
    },
    diagnosisPreview: {
        fontSize: scale(18),
        fontWeight: '700',
        color: '#333',
        marginBottom: 8,
    },
    severityBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
    },
    dot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        marginRight: 6,
    },
    severityText: { 
        fontSize: scale(11), 
        fontWeight: '800',
    },
    arrowIcon: { 
        fontSize: scale(20), 
        color: '#E9574A',
        marginLeft: 10,
        opacity: 0.6,
    },
    loaderContainer: { 
        flex: 1, 
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FFF'
    },
    emptyContainer: {
        marginTop: height * 0.15,
        alignItems: 'center',
        paddingHorizontal: 40,
    },
    emptyTitle: {
        fontSize: scale(18),
        fontWeight: '700',
        color: '#333',
        marginBottom: 8,
    },
    emptyText: { 
        textAlign: 'center', 
        color: '#9CA3AF',
        fontSize: scale(14),
        lineHeight: 20
    }
});

export default ReportsListScreen;