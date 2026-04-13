import { Route, Switch } from "wouter";
import Index from "./pages/index";
import About from "./pages/about";
import Services from "./pages/services";
import StrategicDonors from "./pages/strategic-donors";
import CryptoInvestors from "./pages/crypto-investors";
import Ecommerce from "./pages/ecommerce";
import Startups from "./pages/startups";
import Contractors from "./pages/contractors";
import RealEstate from "./pages/real-estate";
import { Provider } from "./components/provider";

function App() {
        return (
                <Provider>
                        <Switch>
                                <Route path="/" component={Index} />
                                <Route path="/about" component={About} />
                                <Route path="/services" component={Services} />
                                <Route path="/strategic-donors" component={StrategicDonors} />
                                <Route path="/crypto-investors" component={CryptoInvestors} />
                                <Route path="/ecommerce" component={Ecommerce} />
                                <Route path="/startups" component={Startups} />
                                <Route path="/contractors" component={Contractors} />
                                <Route path="/real-estate" component={RealEstate} />
                        </Switch>
                </Provider>
        );
}

export default App;
