import ssl
import socket
from datetime import datetime


def check_ssl(domain):

    try:

        context = ssl.create_default_context()

        with socket.create_connection((domain, 443), timeout=5) as sock:

            with context.wrap_socket(
                sock,
                server_hostname=domain
            ) as ssock:

                cert = ssock.getpeercert()

        issuer = dict(
            x[0] for x in cert["issuer"]
        )

        expiry = cert["notAfter"]

        expiry_date = datetime.strptime(
            expiry,
            "%b %d %H:%M:%S %Y %Z"
        )

        days_remaining = (
            expiry_date - datetime.utcnow()
        ).days

        return {
            "valid": True,
            "issuer": issuer.get("organizationName"),
            "expiry_date": expiry,
            "days_remaining": days_remaining
        }

    except Exception as e:

        return {
            "valid": False,
            "error": str(e)
        } 