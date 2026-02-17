import { useState } from 'react';
import './App.css';

function DisplayScreen({displayText}) {
  return (
    <div className="displayScreen">
      {displayText}
    </div>
  );
}

function KeypadButton({label, onPress}) {
  return (
    <button className="keypadButton" onClick={onPress}>
      {label}
    </button>
  );
}

function App() {

  const [securityCode, setSecurityCode] = useState("1234567890");
  const [currentInput, setCurrentInput] = useState(0);
  const [screenText, setScreenText] = useState("INPUT CODE");
  const [codeChangeMode, setCodeChangeMode] = useState(0);

  const handleNumberPress = (e) => {
    e.preventDefault();
    const pressedValue = e.target.innerHTML;
      if (currentInput === 0) {
        setCurrentInput(pressedValue)
        setScreenText(pressedValue);
      } else {
        setCurrentInput(currentInput+pressedValue)
        setScreenText(currentInput+pressedValue);
      }
  };

  const handleEnterPress = () => {    
    if (codeChangeMode === 0) {
      if(currentInput === securityCode) {
        setScreenText("OPEN");
      } else {
        setScreenText("LOCKED");
      }
    } else if (codeChangeMode === 1) {
      if(currentInput === securityCode) {
        setScreenText("ENTER NEW CODE");
        setCodeChangeMode(2);
      } else {
        setScreenText("INVALID CODE");
      }
    } else if (codeChangeMode === 2) {
      if(currentInput.length >= 8) {
        setSecurityCode(currentInput);
        setScreenText("CHANGE CODE SUCCESSFUL");
        setCurrentInput(0);
        setCodeChangeMode(0);
      } else {
        setScreenText("CODE SHOULD BE 8 DIGITS");
        setCurrentInput(0);
      }
    }
    setCurrentInput(0);
  };

  const handleResetPress = () => {
    setCurrentInput(0);
    setScreenText("INPUT CODE");
  };

  const handleNamePress = () => {
    setCurrentInput(0);
    setScreenText("THEEANNA JETHER ALEJOS");
  };

  const handleSubjectPress = () => {
    setCurrentInput(0);
    setScreenText("CPEITEL3");
  };

  const handlePinChangePress = () => {
    setCurrentInput(0);
    setScreenText("ENTER CURRENT CODE");
    setCodeChangeMode(1);
  };

  return ( 
    <div className="keypadContainer">
      <DisplayScreen displayText={screenText}/>
      <div className="buttonGrid">
        <KeypadButton label="7" onPress={handleNumberPress}/>
        <KeypadButton label="8" onPress={handleNumberPress}/>
        <KeypadButton label="9" onPress={handleNumberPress}/>
        <KeypadButton label="4" onPress={handleNumberPress}/>
        <KeypadButton label="5" onPress={handleNumberPress}/>
        <KeypadButton label="6" onPress={handleNumberPress}/>
        <KeypadButton label="1" onPress={handleNumberPress}/>
        <KeypadButton label="2" onPress={handleNumberPress}/>
        <KeypadButton label="3" onPress={handleNumberPress}/>
        <KeypadButton label="RESET" onPress={handleResetPress}/>
        <KeypadButton label="0" onPress={handleNumberPress}/>
        <KeypadButton label="ENTER" onPress={handleEnterPress}/>
        <KeypadButton label="NAME" onPress={handleNamePress}/>
        <KeypadButton label="SUBJ" onPress={handleSubjectPress}/>
        <KeypadButton label="PIN" onPress={handlePinChangePress}/>
      </div>  
    </div>  
  );
}

export default App;