import Home from "../panels/home";
import About from "../panels/about";
import Offer from "../panels/offer";
import How from "../panels/how";
import Testimonials from "../panels/testemonials";
import CommonQuestions from "../panels/common-questions";
import Contact from "../panels/contact";
import Footer from "./footer";
import { getDictionary } from "../../lib/get-dictionary";

export const Main = ({
  dictionary,
}: {
  dictionary: Awaited<ReturnType<typeof getDictionary>>["main"];
}) => {
  return (
    <>
      <Home dictionary={dictionary.home} />
      <About dictionary={dictionary.about} />
      <Offer dictionary={dictionary.offer} />
      <How dictionary={dictionary.how} />
      <Testimonials dictionary={dictionary.testimonials} />
      <CommonQuestions dictionary={dictionary["common-questions"]} />
      <Contact dictionary={dictionary.contact} />
      <Footer dictionary={dictionary.footer} />
    </>
  );
};
