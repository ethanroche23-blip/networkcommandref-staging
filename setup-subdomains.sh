#!/bin/sh
set -eu

mkdir -p /var/www/html/cisco /var/www/html/fortinet

install -m 644 cisco-switches.html /var/www/html/cisco/index.html
install -m 644 cisco-router.html /var/www/html/cisco/router.html
install -m 644 cisco-firewall.html /var/www/html/cisco/firewall.html
install -m 644 cisco-nxos.html /var/www/html/cisco/nxos.html
install -m 644 cisco-ftd.html /var/www/html/cisco/ftd.html
install -m 644 cisco-iosxr.html /var/www/html/cisco/iosxr.html
install -m 644 cisco-wireless.html /var/www/html/cisco/wireless.html
install -m 644 cisco-sdwan.html /var/www/html/cisco/sdwan.html
install -m 644 cisco-iosxe.html /var/www/html/cisco/iosxe.html
install -m 644 fortinet.html /var/www/html/fortinet/index.html
install -m 644 certifications.html /var/www/html/certifications.html
install -m 644 ccna.html /var/www/html/ccna.html
install -m 644 sitemap.xml robots.txt /var/www/html/
install -m 644 cisco-sitemap.xml /var/www/html/cisco/sitemap.xml
install -m 644 fortinet-sitemap.xml /var/www/html/fortinet/sitemap.xml
install -m 644 styles.css app.js /var/www/html/cisco/
install -m 644 app.js /var/www/html/cisco/app-v12.js
install -m 644 app.js /var/www/html/cisco/app-v25.js
install -m 644 app.js /var/www/html/cisco/app-v30.js
install -m 644 app.js /var/www/html/cisco/app-v33.js
install -m 644 app.js /var/www/html/cisco/app-v37.js
install -m 644 styles.css app.js /var/www/html/fortinet/
sed -i 's|<script src="app.js"></script>|<script src="app-v37.js"></script>|' /var/www/html/cisco/iosxe.html

TOP_NAV='<nav class="topnav" aria-label="Primary navigation"><a href="https://networkcommandref.com#vendors">Vendors</a><a href="https://networkcommandref.com#about">About</a></nav>'
for page in nxos.html ftd.html iosxr.html wireless.html sdwan.html; do
    sed -i "0,/<\\/a><\\/header>/s|</a></header>|</a>$TOP_NAV</header>|" "/var/www/html/cisco/$page"
done

CISCO_MENU='<label class="device-select-label" for="platform-menu">Cisco section</label><select class="device-select" id="platform-menu" onchange="if(this.value) window.location.href=this.value"><optgroup label="IOS / IOS XE"><option value="iosxe.html">IOS / IOS XE index</option><option value="index.html">Switches</option><option value="router.html">Routers</option><option value="wireless.html">Wireless</option><option value="sdwan.html">SD-WAN</option></optgroup><optgroup label="NX-OS"><option value="nxos.html">Nexus switches</option></optgroup><optgroup label="ASA OS"><option value="firewall.html">ASA firewalls</option></optgroup><optgroup label="FTD"><option value="ftd.html">Firepower Threat Defense</option></optgroup><optgroup label="IOS XR"><option value="iosxr.html">Service-provider routers</option></optgroup></select>'
for page in index.html router.html firewall.html; do
    sed -i "s|<label class=\"device-select-label\" for=\"cisco-section\">.*</select>|$CISCO_MENU|" "/var/www/html/cisco/$page"
done
sed -i 's|<option value="index.html">Switches</option>|<option value="index.html" selected>Switches</option>|' /var/www/html/cisco/index.html
sed -i 's|<option value="router.html">Routers</option>|<option value="router.html" selected>Routers</option>|' /var/www/html/cisco/router.html
sed -i 's|<option value="firewall.html">ASA firewalls</option>|<option value="firewall.html" selected>ASA firewalls</option>|' /var/www/html/cisco/firewall.html

for page in nxos.html ftd.html iosxr.html wireless.html sdwan.html; do
    sed -i "0,/<\\/h2>/s|</h2>|</h2>$CISCO_MENU|" "/var/www/html/cisco/$page"
done
sed -i 's|<option value="nxos.html">Nexus switches</option>|<option value="nxos.html" selected>Nexus switches</option>|' /var/www/html/cisco/nxos.html
sed -i 's|<option value="ftd.html">Firepower Threat Defense</option>|<option value="ftd.html" selected>Firepower Threat Defense</option>|' /var/www/html/cisco/ftd.html
sed -i 's|<option value="iosxr.html">Service-provider routers</option>|<option value="iosxr.html" selected>Service-provider routers</option>|' /var/www/html/cisco/iosxr.html
sed -i 's|<option value="wireless.html">Wireless</option>|<option value="wireless.html" selected>Wireless</option>|' /var/www/html/cisco/wireless.html
sed -i 's|<option value="sdwan.html">SD-WAN</option>|<option value="sdwan.html" selected>SD-WAN</option>|' /var/www/html/cisco/sdwan.html

install -m 644 networkcommandref-subdomains.conf /etc/nginx/sites-available/networkcommandref-subdomains
ln -sfn /etc/nginx/sites-available/networkcommandref-subdomains /etc/nginx/sites-enabled/networkcommandref-subdomains

chown -R www-data:www-data /var/www/html
nginx -t
systemctl reload nginx
echo "Subdomain sites installed successfully."
