import Controller from "sap/ui/core/mvc/Controller";
import Input from "sap/m/Input";
import Label from "sap/m/Label";
import Select from "sap/m/Select";
import View from "sap/ui/core/mvc/View";

/**
 * @namespace logaligroup.employees.controller
 */
export default class MainView extends Controller {

    /*eslint-disable @typescript-eslint/no-empty-function*/
    public onInit(): void {

    }

    onValidate(): void {
        let inputEmployee = this.byId("inputEmployee") as Input;
        let valueEmployee = inputEmployee.getValue();

        const oView = this.getView() as View;
        const labelCountry = oView.byId("labelCountry") as Label;
        const slCountry = oView.byId("slCountry") as Select;

        if (valueEmployee.length === 6) {
            //inputEmployee.setDescription("OK");
            labelCountry.setVisible(true);
            slCountry.setVisible(true);
        } else {
            //inputEmployee.setDescription("Not OK");
            labelCountry.setVisible(false);
            slCountry.setVisible(false);
        }
    }
}