# bash r3.sh wait id tag id tag id tag
[[ "$1" =~ ^[0-9]+$ ]] || { echo "first argument is the wait"; exit 1; }
w=$1; shift; while [ $# -ge 2 ]; do timeout 400 node any.mjs $1 $2 > /tmp/$2.log 2>&1 & shift 2; done; sleep $w
