def findMinimalSubString(str1, str2, index):
    checkString=""
    currValue=0
    stringCounter=0
    result = ""
    stringList=[]
    size=0
    if(len(str1)==0 or len(str2)==0):
        return ""
    if(len(str1)<len(str2)):
        return ""
    if(len(str1)==len(str2) and str1==str2):
        return str2
    
    for i in range(0, len(str1)):
        if(str1[i] in str2):
            stringCounter+=1
            currValue=i
            checkString+=str1[i]
            if(stringCounter==len(str2)):
                stringList.append(checkString)
                stringCounter=0
                checkString=""
        else:
            if(stringCounter>0):
                checkString+=str1[i]
    for i in stringList:
        size = len(i)
        result+=i
        if(len(i)<len(result)):
            result=i
    return result


string1 = "XHXHXHADOBECODEBANCXHXHXHX"
string2 = "ABC"
print(findMinimalSubString(string1, string2, 0))