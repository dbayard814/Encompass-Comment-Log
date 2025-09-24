async function Button3_click(ctrl) { 
    elli.script.getObject("Categorybox3").then(function (cb) { cb.visible(false); });
    var loan = await elli.script.getObject("loan");
    var entry11 = await loan.getField("CX.LO.LOAN.NOTES11");
    var entry1 = await loan.getField("CX.LO.LOAN.NOTES1");
    var entry2 = await loan.getField("CX.LO.LOAN.NOTES2");
    var entry3 = await loan.getField("CX.LO.LOAN.NOTES3");
    var entry4 = await loan.getField("CX.LO.LOAN.NOTES4");
    var entry5 = await loan.getField("CX.LO.LOAN.NOTES5");
    var entry6 = await loan.getField("CX.LO.LOAN.NOTES6");
    var entry7 = await loan.getField("CX.LO.LOAN.NOTES7");
    var entry8 = await loan.getField("CX.LO.LOAN.NOTES8");
    var entry9 = await loan.getField("CX.LO.LOAN.NOTES9");
    var entry10 = await loan.getField("CX.LO.LOAN.NOTES10");
    async function getToken() {
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/x-www-form-urlencoded");

        const urlencoded = new URLSearchParams();
        urlencoded.append("grant_type", "password");
        urlencoded.append("username", "admin@encompass:BE901421");
        urlencoded.append("password", "Pmc2023//");
        urlencoded.append("client_id", "xi21h3z");
        urlencoded.append("client_secret", "DFpEK5K&DaEIhjzA0OyLzHb4xoUfImmL4OuIwth!qumn5tg65eSBvak7gf810hPW");
        
        const requestOptions = {
        method: "POST",
        headers: myHeaders,
        body: urlencoded,
        redirect: "follow"
        };

        try {
        const response = await fetch("https://api.elliemae.com/oauth2/v1/token", requestOptions);
        const result = await response.json(); // Change from .text() to .json()
        console.log(result)
        return { access_token: result.access_token, token_type: result.token_type };
        } catch (error) {
        console.error(error);
        };
    }

    async function convLog(guid, token) {
        var entry = entry11 || "";
        if (entry1) {
            entry = `${entry}
            Please provide type of bankruptcy and when it was discharged: ${entry1}`;
        }
        if (entry2) {
            entry = `${entry} 
            Please provide the date of the prior foreclosure: ${entry2}`;
        }
        if (entry3) {
            entry = `${entry} 
            Please explain why there are excluded liabilities: ${entry3}`;
        }
        if (entry4) {
            entry = `${entry} 
            Please provide information about the child support, separation maintenance, or alimony payments paid by the borrower: ${entry4}`;
        }
        if (entry5) {
            entry = `${entry} 
            It appears that the borrower or co-borrower have started a new job.  Please explain: ${entry5}`;
        }
        if (entry6) {
            entry = `${entry} 
            Please confirm that the borrower will continue to receive their child support and/or alimony for at least 3 years: ${entry6}`;
        }
        if (entry7) {
            entry = `${entry} 
            Please identify the source of funds for the Cash to Close: ${entry7}`;
        }
        if (entry8) {
            entry = `${entry} 
            Please identify the source of the gift: ${entry8}`;
        }
        if (entry9) {
            entry = `${entry} 
            The borrower has indicated that a family member or business affiliate may be involved in the sale.  Please explain: ${entry9}`;
        }
        if (entry10) {
            entry = `${entry} 
            Please confirm if the manufactured home has had its title removed.  If not, please indicate when this will be completed: ${entry10}`;
        }
        const myHeaders3 = new Headers();
        myHeaders3.append("Content-Type", "application/json");
        myHeaders3.append("Authorization", `${token.token_type} ${token.access_token}`);

        const raw = JSON.stringify({
            comments: entry,
            inLogIndicator: true,
            isEmailIndicator: true,
            name: "Underwriting",
            company: "Loan Notes for Underwriting"
        });

        const requestOptions3 = {
        method: "PATCH",
        headers: myHeaders3,
        body: raw,
        redirect: "follow"
        };

      fetch(`https://api.elliemae.com/encompass/v3/loans/${guid}/conversationlogs?action=add`, requestOptions3)
      .then((response) => response.text())
      .then((result) => console.log(result))
      .catch((error) => console.error(error));
    }

    (async function main() {
        const guid = await loan.getField('GUID');
        const token = await getToken();
        await convLog(guid, token)
        })().catch(err => console.error(err)); 
}
  