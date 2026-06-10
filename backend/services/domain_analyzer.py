from services.ssl_checker import check_ssl 
from services.threat_engine import calculate_risk 
import whois
import dns.resolver
from services.threat_engine import (
    calculate_risk,
    generate_domain_summary
)

def analyze_domain(domain):

    result = {
        "domain": domain,
        "registrar": None,
        "creation_date": None,
        "expiration_date": None,
        "nameservers": [],
        "dns_records": {}
    }

    try:
        w = whois.whois(domain)
        result["registrar"] = w.registrar
        result["raw_creation_date"] = w.creation_date 
        creation_date = w.creation_date
        expiration_date = w.expiration_date
        if isinstance(creation_date, list):
              creation_date = creation_date[0]
        if isinstance(expiration_date, list):
              expiration_date = expiration_date[0]
        result["creation_date"] = (
              creation_date.strftime("%d %b %Y")
              if creation_date else None)
        result["expiration_date"] = (
              expiration_date.strftime("%d %b %Y")
              if expiration_date else None)
        result["raw_creation_date"] = creation_date

        if w.name_servers:
            result["nameservers"] = list(w.name_servers)

    except Exception as e:
        result["whois_error"] = str(e)

    try:
        result["dns_records"]["A"] = [
            str(x)
            for x in dns.resolver.resolve(domain, "A")
        ]
    except:
        result["dns_records"]["A"] = []

    try:
        result["dns_records"]["MX"] = [
            str(x.exchange)
            for x in dns.resolver.resolve(domain, "MX")
        ]
    except:
        result["dns_records"]["MX"] = []

    # Run risk analysis regardless of DNS result        
    risk = calculate_risk(result)
    result["risk_level"] = risk["risk_level"] 
    result["domain_age"] = risk["age_info"] 
    result["risk_score"] = risk["score"]
    result["reasons"] = risk["reasons"]

    result["ssl"] = check_ssl(domain) 
    result["confidence"] = risk["confidence"] 
    result["summary"] = generate_domain_summary(result) 
    return result  