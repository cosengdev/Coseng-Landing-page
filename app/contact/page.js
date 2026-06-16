import CentralTopPages from "@/components/centralTopPages/centralTopPages";
import ContactForm from "./ContactForm";
import SideBar from "@/components/sideBar/sideBar";
import aboutClasses from "@/app/about/about.module.css";

export default function ContactPage() {
  return (
    <main className={aboutClasses.about}>
      <CentralTopPages
        caption="Get In Touch"
        image="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80"
        title="Let's Work Together"
      />
      <SideBar>
        <ContactForm />
      </SideBar>
    </main>
  );
}