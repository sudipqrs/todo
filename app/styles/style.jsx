const { StyleSheet } = require("react-native");

const styles = StyleSheet.create({
    outerContainer: {
        flex: 1,
        backgroundColor: '#FFF8E7',
    },
    innerContainer: {
        flex: 1,
        marginTop: 40,
        backgroundColor: '#FFF8E7',
        borderRadius: 12,
        padding: 20,
        fontFamily: 'SourceSerifPro_400Regular',
    },
    headerText: {
        fontFamily: 'SourceSerifPro_600SemiBold',
        fontSize: 24,
        letterSpacing: -0.5,
        marginBottom: 10,
    },
    checkbox: {
        width: 20,
        height: 20,
    },
    taskContainer: {
        display: 'flex'
    },
    taskList: {
        display: 'flex'
    },
    taskItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
        padding: 10,
        borderRadius: 8,
        marginBottom: 8,
        // gap: 12,
    },
    taskDesc: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginLeft: 12,
    },
    taskText: {
        fontFamily: 'SourceSerifPro_400Regular',
        fontSize: 18
    },
    taskTime: {
        fontFamily: 'SourceSerifPro_400Regular',
        fontSize: 18
    },
    taskTextCompleted: {
        textDecorationLine: 'line-through',
        opacity: 0.5,
    },
    taskTimeCompleted: {
        opacity: 0.5,
    },

});

export default styles;