import Navbar from "../components/Navbar";
import Card from "../components/Card";
import Footer from "../components/Footer"; 
function Services(){
    return (
        <main>
           <section>
              <Navbar />
              <section>
                <Card />
                <Card />
                <Card />
                <Card />
              </section>
              <Footer />
           </section>
        </main>
    );
}
export default Services