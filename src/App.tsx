import React, { useState } from "react";
import RegistrationForm from "@/components/RegistrationForm";
import TicketConfirmation from "@/components/TicketConfirmation";
import InstructionPage from "@/components/InstructionPage";
import BackgroundParticles from "@/components/BackgroundParticles";

export default function App() {
  const [step, setStep] = useState<number>(1);
  const [ticketData, setTicketData] = useState<any>(null);

  const handleSuccess = (data: any) => {
    setTicketData(data);
    setStep(3);
  };

  return (
    <main>
      <BackgroundParticles />
      
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {step === 1 && <InstructionPage onNext={() => setStep(2)} />}
        {step === 2 && <RegistrationForm onSuccess={handleSuccess} />}
        {step === 3 && <TicketConfirmation data={ticketData} />}
      </div>
    </main>
  );
}
