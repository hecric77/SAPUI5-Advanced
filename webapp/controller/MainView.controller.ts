import Controller from "sap/ui/core/mvc/Controller";
import Input from "sap/m/Input";
import Label from "sap/m/Label";
import Select from "sap/m/Select";
import View from "sap/ui/core/mvc/View";
import JSONModel from "sap/ui/model/json/JSONModel";
import ResourceModel from "sap/ui/model/resource/ResourceModel";
import ResourceBundle from "sap/base/i18n/ResourceBundle";
import Filter from "sap/ui/model/Filter";
import FilterOperator from "sap/ui/model/FilterOperator";
import List from "sap/m/List";
import JSONListBinding from "sap/ui/model/json/JSONListBinding";

/**
 * @namespace logaligroup.employees.controller
 */
export default class MainView extends Controller {

    /*eslint-disable @typescript-eslint/no-empty-function*/
    public onInit(): void {
        let oJSONModel = new JSONModel() as JSONModel;
        let oView = this.getView() as View;
        let i18Model = this.getOwnerComponent()!.getModel("i18n") as ResourceModel;
        let i18Bundle = i18Model.getResourceBundle() as ResourceBundle;

        // let oJSON = {
        //     employeeId : "12345",
        //     countryKey : "UK",
        //     listCountry: [
        //         {
        //             key : "US",
        //             text : i18Bundle.getText("countryUS")
        //         },
        //         {
        //             key : "UK",
        //             text : i18Bundle.getText("countryUK")
        //         },
        //         {
        //             key : "ES",
        //             text : i18Bundle.getText("countryES")
        //         }
        //     ]
        // };

        // oJSONModel.setData(oJSON);
        oJSONModel.loadData("./localService/mainService/mockdata/Employees.json", false);

        // oJSONModel.attachRequestCompleted(function (oEventModel){
        // console.log(JSON.stringify(oJSONModel.getData()));
        // });
        
        oView.setModel(oJSONModel);
    }

    onFilter(): void{
        let oJSONModel = this.getView()?.getModel() as JSONModel;
        let oJSON = oJSONModel.getData();

        let filters = [];

        if (oJSON.EmployeeId !== "") {
            filters.push(new Filter("EmployeeID", FilterOperator.EQ, oJSON.EmployeeId));
        }

        if (oJSON.CountryKey !== "") {
            filters.push(new Filter("Country", FilterOperator.EQ, oJSON.CountryKey));
        }

        let oList = this.getView()?.byId("tableEmployee") as List;
        let oBinding = oList.getBinding("items") as JSONListBinding;
        oBinding.filter(filters);
    }

    onClearFilter(): void{
        let oJSONModel = this.getView()?.getModel() as JSONModel;
        oJSONModel.setProperty("/EmployeeId", "");
        oJSONModel.setProperty("/CountryKey", "");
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