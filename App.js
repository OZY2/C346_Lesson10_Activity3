import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, SectionList, Image, TouchableOpacity } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

const datasource = [
    {
        title: "Fire",
        icon: "fire",
        txtcolor: "red",
        bgcolor: "#FFEBEE",
        data: [
            { name: 'Charmander', cardnumber: '4' },
            { name: 'Charizard ex', cardnumber: '6' },
        ],
    },
    {
        title: "Water",
        icon: "tint",
        txtcolor: "blue",
        bgcolor: "#E3F2FD",
        data: [
            { name: 'Squirtle', cardnumber: '7' },
            { name: 'Blastoise ex', cardnumber: '9' },
        ],
    },
    {
        title: "Grass",
        icon: "leaf",
        txtcolor: "green",
        bgcolor: "#E8F5E8",
        data: [
            { name: 'Bulbasaur', cardnumber: '1' },
            { name: 'Venusaur ex', cardnumber: '3' },
        ],
    },
];

const App = () => {
    const renderItem = ({ item }) => (
        <TouchableOpacity style={styles.itemContainer}>
            <Text style={styles.pokemonName}>{item.name}</Text>
            <Image
                source={{ uri: `https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_${item.cardnumber}-2x.png` }}
                style={styles.cardImage}
            />
        </TouchableOpacity>
    );

    const renderSectionHeader = ({ section }) => (
        <View style={[styles.sectionHeader, { backgroundColor: section.bgcolor }]}>
            <FontAwesome name={section.icon} size={16} color={section.txtcolor} />
            <Text style={[styles.sectionTitle, { color: section.txtcolor, marginLeft: 8 }]}>
                {section.title}
            </Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.addButton}>
                <Text style={styles.addButtonText}>Add Pokemon</Text>
            </TouchableOpacity>

            <SectionList
                sections={datasource}
                keyExtractor={(item, index) => item.name + index}
                renderItem={renderItem}
                renderSectionHeader={renderSectionHeader}
                style={styles.list}
            />
            <StatusBar style="auto" />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        paddingTop: 50,
    },
    addButton: {
        backgroundColor: '#2196F3',
        padding: 15,
        margin: 10,
        borderRadius: 5,
        alignItems: 'center',
    },
    addButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
    list: {
        flex: 1,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    itemContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    pokemonName: {
        fontSize: 16,
        fontWeight: '500',
    },
    cardImage: {
        width: 80,
        height: 110,
        resizeMode: 'contain',
    },
});

export default App;