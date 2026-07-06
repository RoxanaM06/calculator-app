import ButtonCalculatorCustom from '@/components/ButtonCalculatorCustom';
import TextCustom from '@/components/TextCustom';
import { Colors } from '@/constants/theme';
import { globalStyles } from '@/styles/global-styles';
import { View } from 'react-native'

const CalculatorApp = () => {
  return (
    <View style={ globalStyles.calculatorContainer }>
      <View style={{ paddingHorizontal: 30, marginBottom: 20 }}>
        <TextCustom variant='h1'>10 x 10</TextCustom>
        <TextCustom variant='h2'>100</TextCustom>
      </View>

      <View style={ globalStyles.row }>
        <ButtonCalculatorCustom
          label="C"
          blackText
          color={ Colors.lightGray }
          onPress={() => console.log('C')}
        />
        <ButtonCalculatorCustom
          label="+/-"
          blackText
          color={ Colors.lightGray }
          onPress={() => console.log('+/-')}
        />
        <ButtonCalculatorCustom
          label="del"
          blackText
          color={ Colors.lightGray }
          onPress={() => console.log('del')}
        />
        <ButtonCalculatorCustom
          label="÷"
          color={ Colors.orange }
          onPress={() => console.log('÷')}
        />
      </View>

      <View style={ globalStyles.row }>
        <ButtonCalculatorCustom
          label="7"
          onPress={() => console.log('7')}
        />
        <ButtonCalculatorCustom
          label="8"
          onPress={() => console.log('8')}
        />
        <ButtonCalculatorCustom
          label="9"
          onPress={() => console.log('9')}
        />
        <ButtonCalculatorCustom
          label="x"
          color={ Colors.orange }
          onPress={() => console.log('x')}
        />
      </View>

      <View style={ globalStyles.row }>
        <ButtonCalculatorCustom
          label="4"
          onPress={() => console.log('4')}
        />
        <ButtonCalculatorCustom
          label="5"
          onPress={() => console.log('5')}
        />
        <ButtonCalculatorCustom
          label="6"
          onPress={() => console.log('6')}
        />
        <ButtonCalculatorCustom
          label="-"
          color={ Colors.orange }
          onPress={() => console.log('-')}
        />
      </View>

      <View style={ globalStyles.row }>
        <ButtonCalculatorCustom
          label="1"
          onPress={() => console.log('1')}
        />
        <ButtonCalculatorCustom
          label="2"
          onPress={() => console.log('2')}
        />
        <ButtonCalculatorCustom
          label="3"
          onPress={() => console.log('3')}
        />
        <ButtonCalculatorCustom
          label="+"
          color={ Colors.orange }
          onPress={() => console.log('+')}
        />
      </View>

      <View style={ globalStyles.row }>
        <ButtonCalculatorCustom
          label="0"
          doubleSize
          onPress={() => console.log('0')}
        />
        <ButtonCalculatorCustom
          label="."
          onPress={() => console.log('.')}
        />
        <ButtonCalculatorCustom
          label="="
          color={ Colors.orange }
          onPress={() => console.log('=')}
        />
      </View>
    </View>
  )
}

export default CalculatorApp